import { ChangeEvent } from 'react';
import { Checkbox, FormControlLabel } from '@mui/material';
import { TPropsCheckbox } from '../types';

export const SCheckbox = ({
  onChange,
  checked = false,
  label,
  size = 'medium',
  ...props
}: TPropsCheckbox) => {
  const handleChange = (_: ChangeEvent<HTMLInputElement>, nextChecked: boolean) => {
    onChange?.(nextChecked);
  };

  return (
    <FormControlLabel
      control={
        <Checkbox
          checked={checked}
          onChange={handleChange}
          size={size}
          {...props}
        />
      }
      label={label}
    />
  );
};