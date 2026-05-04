import { TMetaData } from '@/widgets/TableConstructor/types/table.type';
import { CREATE_STATUS, DELETE_STATUS, GET_STATUSES, UPDATE_STATUS } from '../../api';
import * as yup from 'yup';
import { createElement } from 'react';
import * as Icons from '@mui/icons-material';
import { getIconComponent } from '@/shared/lib/utils';
import { ChipIsActive, getIconComponentOptionRender, ColorChip } from '@/widgets/TableConstructor/utils';

export const meta: TMetaData = {
  title: 'Статусы',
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
      keyName: 'color',
      label: 'Цвет',
      component: 'colorPicker',
      isShowTable: true,
      mutateValueTable: ColorChip,
      rules: yup.string().required('Укажите цвет'),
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
    get: GET_STATUSES,
    create: CREATE_STATUS,
    update: UPDATE_STATUS,
    delete: DELETE_STATUS,
  },
};
