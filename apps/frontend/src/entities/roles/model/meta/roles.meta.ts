import { TMetaData } from '@/widgets/TableConstructor/types/table.type';
import { CREATE_ROLE, DELETE_ROLE, GET_ROLES, UPDATE_ROLE } from '../../api';
import * as yup from 'yup';
import { createElement } from 'react';
import { Chip } from '@mui/material';
import { ChipIsActive } from '@/widgets/TableConstructor/utils';

export const meta: TMetaData = {
  title: 'Роли',
  showAddButton: true,
  showSearch: true,
  showActions: true,
  actions: ['edit', 'delete', 'copy'],
  fields: [
    {
      keyName: 'name',
      label: 'Название',
      component: 'text',
      isShowTable: true,
      rules: yup
        .string()
        .max(100, 'Максимум 100 символов')
        .required('Укажите название роли'),
    },
    {
      keyName: 'description',
      label: 'Описание',
      component: 'text',
      isShowTable: true,
      rules: yup.string().max(255, 'Максимум 255 символов').optional(),
    },
    {
      keyName: 'isActive',
      label: 'Активна',
      component: 'checkbox',
      isShowTable: true,
      mutateValueTable: ChipIsActive,
      rules: yup.boolean().optional(),
    },
  ],
  api: {
    get: GET_ROLES,
    create: CREATE_ROLE,
    update: UPDATE_ROLE,
    delete: DELETE_ROLE,
  },
};
