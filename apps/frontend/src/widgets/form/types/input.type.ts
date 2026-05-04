import { TextFieldProps } from '@mui/material';

export type TPropsInput = {
  className?: TextFieldProps['className'];
  label?: TextFieldProps['label'];
  size?: TextFieldProps['size'];
  name?: TextFieldProps['name'];
  value?: string;
  error?: TextFieldProps['error'];
  helperText?: TextFieldProps['helperText'];
  onBlur?: TextFieldProps['onBlur'];
  onChange?: (value: string) => void;
  multiline?: TextFieldProps['multiline'];
  rows?: TextFieldProps['rows'];
  placeholder?: TextFieldProps['placeholder'];
  disabled?: TextFieldProps['disabled'];
  fullWidth?: TextFieldProps['fullWidth'];
};
