import { useState, useMemo, useEffect } from 'react';
import type { SortKey } from '@/shared/enums/sort.enum';
import { useParams } from 'react-router-dom';
import { getProposalsByFilters, Proposal } from '@/entities/proposals';
import { Category } from '@/shared/types';
import { getRussianCities } from '@/pages/createContract/api';
import { SelectOption } from '@/pages/createContract/types/createContract.type';
const sortFns: Record<SortKey, (a: Proposal, b: Proposal) => number> = {
  dateDesc: (a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  dateAsc: (a, b) =>
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  titleAsc: (a, b) => a.title.localeCompare(b.title),
  titleDesc: (a, b) => b.title.localeCompare(a.title),
};

/**
 * Модель страницы TaskList по FSD.
 * Содержит бизнес-логику и состояние; UI только подписывается и вызывает действия.
 */
export function useProposalsListModel() {
  const [isRow, setIsRow] = useState(false);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [sort, setSort] = useState<SortKey | ''>('');
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [cities, setCities] = useState<SelectOption[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [nameCategory, setNameCategory] = useState<Category['title']>('');
  const { categoryId } = useParams<{ categoryId: string }>();
  const checkRow = () => setIsRow(prev => !prev);

  const cityItems = useMemo(
    () => cities.map(city => ({ label: city.label, value: city.value })),
    [cities],
  );

  const statusItems = useMemo(
    () =>
      Array.from(
        new Map(
          proposals
            .filter(p => p.status?.id)
            .map(p => [
              String(p.status.id),
              { title: p.status.name || `Статус ${p.status.id}`, value: String(p.status.id) },
            ])
        ).values()
      ),
    [proposals]
  );

  const items = useMemo(() => {
    let list = [...proposals];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(task => task.title.toLowerCase().includes(q));
    }

    if (cityFilter) {
      list = list.filter(task => task.city === cityFilter);
    }

    if (statusFilter) {
      list = list.filter(task => String(task.status?.id ?? '') === statusFilter);
    }

    if (!sort) return list;
    const fn = sortFns[sort];
    return fn ? list.sort(fn) : list;
  }, [sort, search, proposals, cityFilter, statusFilter]);

  async function getProposals() {
    const response = await getProposalsByFilters({
      categoryId: Number(categoryId),
      city: cityFilter || undefined,
      statusId: statusFilter ? Number(statusFilter) : undefined,
    });
    if (response.success) {
      setProposals(response.data);
      setNameCategory(response.data[0]?.category?.title || 'Предложения');
    }
  }

  useEffect(() => {
    getProposals();
    getRussianCities()
      .then(response => {
        if (response.success) {
          setCities(response.data);
        } else {
          setCities([]);
        }
      })
  }, [categoryId, cityFilter, statusFilter]);

  return {
    items,
    isRow,
    checkRow,
    sort,
    setSort,
    search,
    setSearch,
    cityFilter,
    setCityFilter,
    statusFilter,
    setStatusFilter,
    cityItems,
    statusItems,
    nameCategory,
  };
}
