import {
  SCheckbox,
  SDatePicker,
  SFileInput,
  SInput,
  SNumber,
  SSelect,
  SColorPicker,
  SAutoComplate,
} from '@/widgets/form/';
import { ComponentType } from 'react';
import { TTypeComponent } from '../types/table.type';

const components = {
  text: SInput,
  number: SNumber,
  date: SDatePicker,
  select: SSelect,
  checkbox: SCheckbox,
  file: SFileInput,
  autoComplete: SAutoComplate,
  colorPicker: SColorPicker,
};

type DynamicProps = { component: TTypeComponent } & Record<string, unknown>;

export const DynamicComponent = ({ component, ...props }: DynamicProps) => {
  const Component = components[component] as ComponentType<
    Record<string, unknown>
  >;
  return <Component {...props} />;
};
