import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';
import { TPropsSelect } from '../types';
import { useSelectModel } from '../model';

const CLEAR_SELECT_VALUE = '__clear_select_value__';

export const SSelect = ({
  items,
  isReturnObject = false,
  returnObject = false,
  clearable = true,
  clearLabel = 'Очистить',
  label,
  size,
  onChange,
  onBlur,
  name,
  value = '',
  error,
  helperText,
  fetchData,
  multiple = false,
  itemTitle = 'label',
  itemValue = 'value',
}: TPropsSelect) => {
  const {
    listItems,
    selectedValue,
    handleChangeValue,
    renderSelectedValue,
    getOptionValue,
    getOptionLabel,
  } = useSelectModel({
    fetchData,
    itemTitle,
    itemValue,
    items,
    isReturnObject,
    returnObject,
    multiple,
    onChange,
    value,

  });

  return (
    <FormControl fullWidth size={size} error={error}>
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
      <Select
        labelId={`${name}-label`}
        id={name}
        name={name}
        value={selectedValue}
        multiple={multiple}
        label={label}
        onBlur={onBlur}
        onChange={(event: SelectChangeEvent<unknown>) => {
          const nextValue = event.target.value;

          if (multiple && Array.isArray(nextValue) && nextValue.includes(CLEAR_SELECT_VALUE)) {
            handleChangeValue([]);
            return;
          }

          if (!multiple && nextValue === CLEAR_SELECT_VALUE) {
            handleChangeValue('');
            return;
          }

          handleChangeValue(nextValue);
        }}
        renderValue={renderSelectedValue}
      >
        {clearable && (
          <MenuItem value={CLEAR_SELECT_VALUE}>
            {clearLabel}
          </MenuItem>
        )}
        {listItems.map((item, index) => {
          const optionValue = getOptionValue(item) ?? '';
          const optionLabel = getOptionLabel(item, index);
          return (
            <MenuItem key={`${optionValue}-${index}`} value={optionValue}>
              {optionLabel}
            </MenuItem>
          );
        })}
      </Select>
      {helperText ? <FormHelperText>{helperText}</FormHelperText> : null}
    </FormControl>
  );
};
