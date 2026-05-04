import { TextField } from '@mui/material';
import { TPropsInput } from '../types';

export const SInput = ({
  onChange,
  value = '',
  label,
  size,
  error,
  helperText,
  onBlur,
  name,
  className,
  multiline,
  rows,
  placeholder,
  disabled,
  fullWidth = true,
}: TPropsInput) => {
  return (
    <TextField
      id={name}
      name={name}
      fullWidth={fullWidth}
      label={label}
      variant="outlined"
      value={value}
      onBlur={onBlur}
      className={className}
      onChange={event => onChange?.(event.target.value)}
      size={size}
      error={error}
      helperText={helperText}
      multiline={multiline}
      rows={rows}
      placeholder={placeholder}
      disabled={disabled}
    />
  );
};
