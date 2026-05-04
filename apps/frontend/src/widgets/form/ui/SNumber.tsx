import { ChangeEvent } from 'react';
import { TextField } from '@mui/material';
import { TPropsNumber } from '../types';

export const SNumber = ({
  onChange,
  onBlur,
  name,
  value = '',
  error,
  helperText,
  ...props
}: TPropsNumber) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextRawValue = event.target.value;
    const nextValue = nextRawValue === '' ? '' : Number(nextRawValue);
    onChange?.(nextValue);
  };

  return (
    <TextField
      variant="outlined"
      type="number"
      fullWidth
      name={name}
      id={name}
      value={value}
      onBlur={onBlur}
      onChange={handleChange}
      error={error}
      helperText={helperText}
      {...props}
    />
  );
};