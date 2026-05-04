import { useEffect, useState } from 'react';
import { getProposalsByUserId, Proposal } from '@/entities/proposals';
import { useAppSelector } from '@/shared/store';
import { selectCurrentUser } from '@/entities/users';

export const useAnalitics = () => {
  const user = useAppSelector(selectCurrentUser);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const partnerOffersMock = [
    {
      id: 1,
      title: 'Поиск дистрибьютора в сегменте B2B',
      direction: 'Оптовые продажи',
      status: 'active',
      proposalsCount: 7,
      responsesCount: 24,
      updatedAt: 'Обновлено сегодня',
    },
    {
      id: 2,
      title: 'Партнер для запуска рекламы в Telegram',
      direction: 'Маркетинг',
      status: 'draft',
      proposalsCount: 3,
      responsesCount: 5,
      updatedAt: 'Обновлено вчера',
    },
    {
      id: 3,
      title: 'Поиск интегратора CRM для агентства',
      direction: 'IT и автоматизация',
      status: 'paused',
      proposalsCount: 5,
      responsesCount: 12,
      updatedAt: 'Обновлено 3 дня назад',
    },
  ];

  const totalResponses = partnerOffersMock.reduce(
    (sum, item) => sum + item.responsesCount,
    0
  );
  const activeOffersCount = partnerOffersMock.filter(
    item => item.status === 'active'
  ).length;

  const getProposals = async () => {
    const response = await getProposalsByUserId(user?.id || 0);
    if (response.success) {
      setProposals(response.data);
    }
  };

  useEffect(() => {
    getProposals();
  }, []);

  return {
    totalResponses,
    activeOffersCount,
    proposals,
  };
};
