import { TextFieldProps } from '@mui/material';

export type TPropsNumber = Omit<TextFieldProps, 'onChange' | 'value' | 'type'> & {
  name?: string;
  value?: number | '';
  error?: boolean;
  helperText?: string;
  onBlur?: () => void;
  onChange?: (value: number | '') => void;
};