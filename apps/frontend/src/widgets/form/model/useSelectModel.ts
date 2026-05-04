import { useEffect, useMemo, useState } from 'react';
import { TPropsSelect, TSelectItem, TSelectPrimitive, TSelectValue } from '../types/select.type';

type UseSelectModelParams = Pick<
  TPropsSelect,
  | 'fetchData'
  | 'itemTitle'
  | 'itemValue'
  | 'items'
  | 'isReturnObject'
  | 'returnObject'
  | 'multiple'
  | 'onChange'
  | 'value'
>;

type UseSelectModelResult = {
  listItems: TSelectItem[];
  selectedValue: TSelectPrimitive | TSelectPrimitive[];
  handleChangeValue: (nextValue: unknown) => void;
  renderSelectedValue: (selected: unknown) => string;
  getOptionValue: (item: TSelectItem) => TSelectPrimitive | '';
  getOptionLabel: (item: TSelectItem, index: number) => string;
};

const EMPTY_ITEMS: TSelectItem[] = [];

const isEmptyValue = (input: unknown) =>
  input === undefined || input === null || input === '';

const extractPrimitiveFromObject = (
  input: Record<string, unknown>,
  preferredKeys: string[],
): TSelectPrimitive | null => {
  for (const key of preferredKeys) {
    const candidate = input[key];
    if (typeof candidate === 'string' || typeof candidate === 'number') {
      return candidate;
    }
  }

  return null;
};

export const useSelectModel = ({
  fetchData,
  itemTitle = 'label',
  itemValue = 'value',
  items = EMPTY_ITEMS,
  isReturnObject = false,
  returnObject = false,
  multiple = false,
  onChange,
  value = '',
}: UseSelectModelParams): UseSelectModelResult => {
  const [fetchedItems, setFetchedItems] = useState<TSelectItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    if (!fetchData) {
      return () => {
        isMounted = false;
      };
    }

    fetchData().then(response => {
      if (response.success && isMounted) {
        setFetchedItems(Array.isArray(response.data) ? response.data : []);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [fetchData]);


  
  const listItems = useMemo(
    () => (fetchData ? fetchedItems : items),
    [fetchData, fetchedItems, items],
  );
  const shouldReturnObject = isReturnObject || returnObject;

  const getOptionValue = (item: TSelectItem): TSelectPrimitive | '' => {
    const rawValue = item[itemValue];
    return typeof rawValue === 'string' || typeof rawValue === 'number' ? rawValue : '';
  };

  const getOptionLabel = (item: TSelectItem, index: number): string => {
    const rawLabel = item[itemTitle];
    if (typeof rawLabel === 'string' || typeof rawLabel === 'number') {
      return String(rawLabel);
    }

    return String(getOptionValue(item) || `Option ${index + 1}`);
  };

  const findMatchedOption = (rawValue: TSelectPrimitive) =>
    listItems.find(item => {
      const optionValue = getOptionValue(item);
      const optionLabel = item[itemTitle];
      return (
        String(optionValue) === String(rawValue) ||
        String(optionLabel ?? '') === String(rawValue)
      );
    });

  const toPrimitiveValue = (rawValue: unknown): TSelectPrimitive | null => {
    if (typeof rawValue === 'string' || typeof rawValue === 'number') {
      return rawValue;
    }

    if (rawValue && typeof rawValue === 'object' && !Array.isArray(rawValue)) {
      return extractPrimitiveFromObject(rawValue as Record<string, unknown>, [
        itemValue,
        'id',
        'value',
        itemTitle,
        'name',
        'label',
      ]);
    }

    return null;
  };

  const normalizeSingleValue = (): TSelectPrimitive | '' => {
    if (!listItems.length || isEmptyValue(value)) {
      return '';
    }

    const sourceValue = Array.isArray(value) ? value[0] : value;
    const primitiveSourceValue = toPrimitiveValue(sourceValue);

    if (primitiveSourceValue === null || isEmptyValue(primitiveSourceValue)) {
      return '';
    }

    const matchedOption = findMatchedOption(primitiveSourceValue);
    return matchedOption ? getOptionValue(matchedOption) : primitiveSourceValue;
  };

  const normalizeMultipleValue = (): TSelectPrimitive[] => {
    if (!listItems.length) {
      return [];
    }

    const sourceValues: unknown[] = Array.isArray(value)
      ? value
      : isEmptyValue(value)
        ? []
        : [value];

    return sourceValues
      .map(toPrimitiveValue)
      .filter((item): item is TSelectPrimitive => item !== null)
      .map(rawValue => {
        const matchedOption = findMatchedOption(rawValue);
        return matchedOption ? getOptionValue(matchedOption) : rawValue;
      });
  };

  const selectedValue = multiple ? normalizeMultipleValue() : normalizeSingleValue();

  const handleChangeValue = (nextValue: unknown) => {
    if (!shouldReturnObject) {
      onChange?.(nextValue as TSelectValue);
      return;
    }

    if (multiple) {
      const rawValues = Array.isArray(nextValue) ? nextValue : isEmptyValue(nextValue) ? [] : [nextValue];

      const mappedValues = rawValues.map(rawValue => {
        const primitive = toPrimitiveValue(rawValue);
        if (primitive === null) {
          return rawValue;
        }

        const matchedOption = findMatchedOption(primitive);
        return matchedOption ?? primitive;
      });

      onChange?.(mappedValues as TSelectValue);
      return;
    }

    const primitiveValue = toPrimitiveValue(nextValue);
    if (primitiveValue === null || isEmptyValue(primitiveValue)) {
      onChange?.('' as TSelectValue);
      return;
    }

    const matchedOption = findMatchedOption(primitiveValue);
    onChange?.((matchedOption ?? primitiveValue) as TSelectValue);
  };

  const renderSelectedValue = (selected: unknown) => {
    if (!multiple) {
      const selectedItem = listItems.find(
        item => String(getOptionValue(item)) === String(selected),
      );
      return selectedItem ? getOptionLabel(selectedItem, 0) : String(selected ?? '');
    }

    const selectedValues = Array.isArray(selected) ? selected : [];

    return selectedValues
      .map(raw => {
        const selectedItem = listItems.find(
          item => String(getOptionValue(item)) === String(raw),
        );
        return selectedItem ? getOptionLabel(selectedItem, 0) : String(raw);
      })
      .join(', ');
  };

  return {
    listItems,
    selectedValue,
    handleChangeValue,
    renderSelectedValue,
    getOptionValue,
    getOptionLabel,
  };
};
