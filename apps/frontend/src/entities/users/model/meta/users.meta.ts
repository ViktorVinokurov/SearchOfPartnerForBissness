import { TMetaData, TValue } from '@/widgets/TableConstructor/types/table.type';
import { CREATE_USER, DELETE_USER, GET_USERS, UPDATE_USER } from '../../api';
import { Avatar, Chip } from '@mui/material';
import { createElement } from 'react';
import * as yup from 'yup';
import { GET_ROLES } from '@/entities/roles';
import { ChipIsActive } from '@/widgets/TableConstructor/utils';
export const meta: TMetaData = {
  title: 'Пользователи',
  showAddButton: true,
  showSearch: true,
  showActions: true,
  actions: ['edit', 'delete', 'copy'],
  fields: [
    {
      keyName: 'photo',
      grid: { xs: 12 },
      label: 'Аватар',
      sx: {
        width: '100%',
      },
      component: 'file',
      isShowTable: true,
      mutateValueTable: (value: TValue) => {
        const avatarSrc = typeof value === 'string' ? value : '';
        return createElement(Avatar, { alt: 'avatar', src: avatarSrc });
      },
    },
    {
      keyName: 'firstName',
      grid: { xs: 12, md: 4 },
      label: 'Имя',
      component: 'text',
      isShowTable: true,
      rules: yup.string().max(100, 'Максимум 100 символов').required('Укажите имя'),
    },
    {
      keyName: 'lastName',
      grid: { xs: 12, md: 4 },
      label: 'Фамилия',
      component: 'text',
      isShowTable: true,
      rules: yup.string().max(100, 'Максимум 100 символов').required('Укажите фамилию'),
    },
    {
      keyName: 'patronimic',
      grid: { xs: 12, md: 4 },
      label: 'Отчество',
      component: 'text',
      isShowTable: false,
      rules: yup.string().max(100, 'Максимум 100 символов').required('Укажите отчество'),
    },
    {
      keyName: 'email',
      label: 'Email',
      component: 'text',
      isShowTable: true,
      grid: { xs: 12, md: 6 },
      rules: yup.string().email('Некорректный формат email').required('Укажите email'),
    },
    {
      keyName: 'phone',
      label: 'Телефон',
      component: 'text',
      isShowTable: false,
      grid: { xs: 12, md: 6 },
      rules: yup.string().max(11, 'Максимум 11 символов').required('Укажите телефон'),
    },
    {
      keyName: 'role',
      label: 'Роль',
      component: 'select',
      fetchData: () => GET_ROLES(),
      itemTitle: 'description',
      itemValue: 'id',
      multiple: true,
      isShowTable: false,
      grid: { xs: 12, md: 12 },
    },
    {
      keyName: 'isActive',
      label: 'Активен',
      component: 'checkbox',
      isShowTable: true,
      grid: { xs: 12, md: 6 },
      mutateValueTable: ChipIsActive,
    },
    {
      keyName: 'isDeleted',
      label: 'Удален',
      component: 'checkbox',
      isShowTable: true,
      grid: { xs: 12, md: 6 },
      mutateValueTable: ChipIsActive,
    },
    {
      keyName: 'isBlocked',
      label: 'Заблокирован',
      component: 'checkbox',
      isShowTable: true,
      mutateValueTable: ChipIsActive,
    },
  ],
  api: {
    get: GET_USERS,
    create: CREATE_USER,
    update: UPDATE_USER,
    delete: DELETE_USER,
  },
};
