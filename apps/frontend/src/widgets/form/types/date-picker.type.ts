import { TextFieldProps } from '@mui/material';

export type TPropsDatePicker = Omit<TextFieldProps, 'onChange' | 'value' | 'type'> & {
  value?: string;
  onChange?: (value: string) => void;
};
