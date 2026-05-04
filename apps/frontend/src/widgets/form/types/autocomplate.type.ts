import { TextFieldProps } from '@mui/material';

export type TPropsAutoComplate = {
  options?: any[];
  label: string;
  value: any;
  onChange: (value: any) => void;
  name: string;
  id: string;
  size?: TextFieldProps['size'];
  fullWidth?: boolean;
  disabled?: boolean;
  returnObject?: boolean;
  itemValue?: string;
  itemTitle?: string;
  renderOption?: (props: React.HTMLAttributes<HTMLLIElement>, option: any) => React.ReactNode;
};