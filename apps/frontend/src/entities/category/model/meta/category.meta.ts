import { TMetaData } from '@/widgets/TableConstructor/types/table.type';
import {
  CREATE_CATEGORY,
  DELETE_CATEGORY,
  GET_CATEGORIES,
  UPDATE_CATEGORY,
} from '../../api';
import * as yup from 'yup';
import { createElement } from 'react';
import { Chip } from '@mui/material';
import * as Icons from '@mui/icons-material';
import { getIconComponent } from '@/shared/lib/utils';
import { ChipIsActive, getIconComponentOptionRender } from '@/widgets/TableConstructor/utils';

export const meta: TMetaData = {
  title: 'Категории',
  showAddButton: true,
  showSearch: true,
  showActions: true,
  actions: ['edit', 'delete', 'copy'],
  fields: [
    {
      keyName: 'title',
      label: 'Название',
      component: 'text',
      isShowTable: true,
      rules: yup
        .string()
        .max(100, 'Максимум 100 символов')
        .required('Укажите название роли'),
    },
    {
      keyName: 'icon',
      label: 'Иконка',
      component: 'autoComplete',
      itemTitle: 'label',
      itemValue: 'value',
      returnObject: false,
      options: Object.keys(Icons).map(key => ({
        label: key,
        value: key,
      })),
      renderOption: getIconComponentOptionRender,
      mutateValueTable: data => {
        const IconComponent = getIconComponent(data);
        return IconComponent
          ? createElement(IconComponent, { fontSize: 'small' })
          : '—';
      },
      isShowTable: true,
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
    get: GET_CATEGORIES,
    create: CREATE_CATEGORY,
    update: UPDATE_CATEGORY,
    delete: DELETE_CATEGORY,
  },
};
