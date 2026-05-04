import { TextFieldProps } from '@mui/material';
import { FocusEventHandler } from 'react';

export type TPropsFileInput = Omit<TextFieldProps, 'onChange' | 'value' | 'type'> & {
  name?: string;
  value?: unknown;
  accept?: string;
  placeholder?: string;
  showPreview?: boolean;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onChange?: (file: File | null) => void;
};