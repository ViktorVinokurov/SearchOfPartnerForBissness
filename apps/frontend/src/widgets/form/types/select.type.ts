import { ApiResponse } from '@/shared/types';

export type TSelectPrimitive = string | number;
export type TSelectItem = Record<string, unknown>;
export type TSelectSingleValue = TSelectPrimitive | TSelectItem;
export type TSelectValue = TSelectSingleValue | TSelectSingleValue[];

export type TPropsSelect = {
  multiple?: boolean;
  isReturnObject?: boolean;
  returnObject?: boolean;
  clearable?: boolean;
  clearLabel?: string;
  label?: string;
  items?: TSelectItem[];
  itemTitle?: string;
  itemValue?: string;
  name?: string;
  value?: TSelectValue;
  size?: 'medium' | 'small';
  error?: boolean;
  helperText?: string;
  fetchData?: () => Promise<ApiResponse<any>>;
  onBlur?: () => void;
  onChange?: (value: TSelectValue) => void;
  endAdornment?: boolean;
};