import { SelectChangeEvent } from '@mui/material';
import { ChangeEvent, useState } from 'react';
import { TPropsInput, TPropsSelect } from '../types';

export const useFormElement = ({
  onChange,
}: Pick<TPropsSelect | TPropsInput, 'onChange'>) => {
  const [value, setValue] = useState<string>('');
  const handleChange = (
    event:
      | SelectChangeEvent<string>
      | ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const val = event.target.value;
    setValue(val);
    onChange && onChange(val);
  };

  return {
    value,
    handleChange,
  };
};
