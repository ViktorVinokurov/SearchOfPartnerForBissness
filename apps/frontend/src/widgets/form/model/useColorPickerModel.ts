import { useCallback, useMemo, useRef } from 'react';

const DEFAULT_COLOR = '#9C27B0';

const normalizeHex = (input?: string): string => {
  if (!input) {
    return DEFAULT_COLOR;
  }

  const normalized = input.trim().replace(/^#/, '');
  const isShortHex = /^[0-9a-fA-F]{3}$/.test(normalized);
  const isLongHex = /^[0-9a-fA-F]{6}$/.test(normalized);

  if (!isShortHex && !isLongHex) {
    return DEFAULT_COLOR;
  }

  const hex = isShortHex
    ? normalized
        .split('')
        .map(char => `${char}${char}`)
        .join('')
    : normalized;

  return `#${hex.toUpperCase()}`;
};

type UseColorPickerModelParams = {
  value?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
};

export const useColorPickerModel = ({
  value,
  disabled,
  onChange,
}: UseColorPickerModelParams) => {
  const nativeColorInputRef = useRef<HTMLInputElement | null>(null);

  const normalizedColor = useMemo(() => normalizeHex(value), [value]);

  const openNativeColorPicker = useCallback(() => {
    if (disabled) {
      return;
    }
    nativeColorInputRef.current?.click();
  }, [disabled]);

  const handlePickColor = useCallback(
    (nextColor: string) => {
      onChange?.(normalizeHex(nextColor));
    },
    [onChange],
  );

  return {
    nativeColorInputRef,
    normalizedColor,
    openNativeColorPicker,
    handlePickColor,
  };
};
