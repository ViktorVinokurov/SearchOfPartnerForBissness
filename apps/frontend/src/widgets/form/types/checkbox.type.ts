import { CheckboxProps } from '@mui/material';
import { TFormControlSize } from './common.type';

export type TPropsCheckbox = Omit<CheckboxProps, 'checked' | 'onChange' | 'size'> & {
  checked?: boolean;
  label?: string;
  size?: TFormControlSize;
  onChange?: (checked: boolean) => void;
};
