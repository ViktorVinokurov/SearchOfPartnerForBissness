import { ChangeEvent } from 'react';
import { TextField } from '@mui/material';
import { TPropsDatePicker } from '../types';

export const SDatePicker = ({ onChange, value = '', ...props }: TPropsDatePicker) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    onChange?.(nextValue);
  };

  return (
    <TextField
      variant="outlined"
      type="date"
      fullWidth
      value={value}
      onChange={handleChange}
      slotProps={{ inputLabel: { shrink: true } }}
      {...props}
    />
  );
};
