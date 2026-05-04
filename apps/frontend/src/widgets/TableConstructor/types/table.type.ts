import { ApiResponse } from '@/shared/types';
import { SvgIconTypeMap, SxProps } from '@mui/material';
import { OverridableComponent } from '@mui/material/OverridableComponent';
import { ReactElement } from 'react';
import * as yup from 'yup';
export type TMetaData = {
  title: string;
  showAddButton: boolean;
  showSearch: boolean;
  showActions: boolean;
  actions: ['edit', 'delete', 'copy'];
  fields: TFields[];
  api: TApi;
};

export type TTypeComponent =
  | 'text'
  | 'number'
  | 'date'
  | 'select'
  | 'checkbox'
  | 'file'
  | 'autoComplete'
  | 'colorPicker';
export type TValue =
  | string
  | number
  | boolean
  | string[]
  | TRowTable
  | TRowTable[]
  | number[]
  | File
  | Date
  | ReactElement;
export type TApi = {
  get: (params?: any) => Promise<any>;
  create: (data: any) => Promise<any>;
  update: (id: number, data: any) => Promise<any>;
  delete: (id: number) => Promise<any>;
};

export interface TRowTable {
  [key: string]: TValue;
}

// export type TTypeElement = string|number|boolean|File|Date|TRowTable[]
export type TFields = {
  grid?: {
    xs?: number;
    sm?: number;
    md?: number;
  };
  component: TTypeComponent;
  label: string;
  keyName: string;
  sx?: SxProps;
  class?: string;
  disabled?: boolean;
  rules?: yup.Schema<any>;
  isShowTable?: boolean;
  isShowForm?: boolean | ((form: TRowTable, all?: TRowTable[]) => boolean);
  fetchData?: () => Promise<ApiResponse<any>>;
  itemTitle?: string;
  itemValue?: string;
  returnObject?: boolean;
  multiple?: boolean;
  renderOption?: (
    props: React.HTMLAttributes<HTMLLIElement>,
    option: any
  ) => React.ReactNode;
  options?: {
    label: string;
    value:
      | string
      | number
      | boolean
      | ReactElement
      | (OverridableComponent<SvgIconTypeMap<{}, 'svg'>> & {
          muiName: string;
        });
  }[];
  // validation?:
  //   | TValidation
  //   | ((
  //       form: TRowTable,
  //       all?: TRowTable[],
  //       initialData?: TRowTable,
  //       isEdit?: boolean,
  //     ) => TValidation);
  mutate?: (data: TValue) => any;
  // sort?: DataTableCompareFunction<any>;
  mutateValueTable?: (
    data: TValue,
    values?: TRowTable
  ) => string | ReactElement;
  props?: TFieldsProps;
};

export type TFieldsProps = {
  disabled?: boolean;
  multiple?: boolean;
  fields?: TFields;
  items?: any[];
  itemValue?: string;
  itemTitle?: string;
  clearable?: boolean;
  isReturnObject?: boolean;
  noApi?: boolean;
  returnObject?: boolean;
  returnObjectInValue?: boolean;
  hideDetails?: boolean;
  rules?: string[];
  fetch?: () => ApiResponse<any>;
  defaultValue?: TValue;
};
