import { useCallback, useMemo } from 'react';
import { TPropsAutoComplate } from '../types/autocomplate.type';

const MAX_VISIBLE_OPTIONS = 120;

type UseAutoComplateModelParams = Pick<TPropsAutoComplate, 'options' | 'itemValue' | 'itemTitle'>;

export const useAutoComplateModel = ({ options: rawOptions, itemTitle }: UseAutoComplateModelParams) => {
  const options = useMemo(() => rawOptions ?? [], [rawOptions]);

  const getOptionLabel = useCallback((option: any) => {
    if (typeof option === 'string') {
      return option;
    }
    if (itemTitle) {
      return String(option?.[itemTitle] ?? '');
    }
    return String(option?.label ?? '');
  }, []);

  const getOptionKey = useCallback(
    (option: any) => {
      if (typeof option === 'string') {
        return option;
      }
      if (typeof option?.value === 'string' || typeof option?.value === 'number') {
        return String(option.value);
      }
      return getOptionLabel(option);
    },
    [getOptionLabel],
  );

  const filterOptions = useCallback(
    (currentOptions: any[], state: { inputValue: string }) => {
      const query = state.inputValue.trim().toLowerCase();
      const result: any[] = [];

      for (const option of currentOptions) {
        const label = getOptionLabel(option).toLowerCase();
        if (!query || label.includes(query)) {
          result.push(option);
        }
        if (result.length >= MAX_VISIBLE_OPTIONS) {
          break;
        }
      }

      return result;
    },
    [getOptionLabel],
  );

  const isOptionEqualToValue = useCallback(
    (option: any, value: any) => {
      if (!value) {
        return false;
      }

      return getOptionKey(option) === getOptionKey(value);
    },
    [getOptionKey],
  );

  return {
    options,
    getOptionLabel,
    filterOptions,
    isOptionEqualToValue,
  };
};
