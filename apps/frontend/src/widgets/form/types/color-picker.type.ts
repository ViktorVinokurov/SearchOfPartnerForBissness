import { TextFieldProps } from '@mui/material';

export type TPropsColorPicker = {
  label?: TextFieldProps['label'];
  size?: TextFieldProps['size'];
  name?: TextFieldProps['name'];
  value?: string;
  error?: TextFieldProps['error'];
  helperText?: TextFieldProps['helperText'];
  onBlur?: TextFieldProps['onBlur'];
  onChange?: (value: string) => void;
  disabled?: TextFieldProps['disabled'];
  fullWidth?: TextFieldProps['fullWidth'];
};
