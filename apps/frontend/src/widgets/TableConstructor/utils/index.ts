import { createElement } from 'react';
import { getIconComponent } from '@/shared/lib/utils';
import { Chip, ChipProps } from '@mui/material';
import { TValue } from '../types/table.type';

export const getIconComponentOptionRender = (
  props: React.HTMLAttributes<HTMLLIElement>,
  option: { value: string; label: string }
) => {
  const IconComponent = getIconComponent(option.value);
  return createElement(
    'li',
    {
      ...props,
      style: {
        ...(props.style ?? {}),
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      },
    },
    IconComponent ? createElement(IconComponent, { fontSize: 'small' }) : null,
    option.label
  );
};
export const ChipIsActive = (data: TValue) =>
  createElement(Chip, {
    color: data ? 'success' : 'default',
    label: data ? 'Активен' : 'Неактивен',
    size: 'small',
  });
export const ColorChip = (data: TValue) =>
  createElement('div', {
    style: {
      width: 10,
      height: 10,
      backgroundColor: data as ChipProps['color'],
    },
  });
