// import { Paper, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
// import * as metaData from '@/entities/users/model/meta';
import { TMetaData } from '@/widgets/TableConstructor/types/table.type';
import { Table } from '@/widgets/TableConstructor/ui/Table';
import { useEffect, useState } from 'react';
import { LoadingSpinner } from '@/shared/ui';

const metaLoaders: Record<string, () => Promise<{ meta: TMetaData }>> = {
  users: () => import('@/entities/users/model/meta/users.meta'),
  roles: () => import('@/entities/roles/model/meta/roles.meta'),
  categories: () => import('@/entities/category/model/meta/category.meta'),
  statuses: () => import('@/entities/statuses/model/meta/statuses.meta'),
};

export const AdminUsersPage = () => {
  const params = useParams();
  const [metaData, setMetaData] = useState<TMetaData | null>(null);

  useEffect(() => {
    const loadMeta = async () => {
      const page = params.page ?? 'users';
      const loader = metaLoaders[page];
      if (!loader) return;
      const module = await loader();
      setMetaData(module.meta);
    };
    loadMeta();
  }, [params.page]);
  if (!metaData) return <LoadingSpinner />;
  return <Table key={params.page ?? 'users'} meta={metaData} />;
};
