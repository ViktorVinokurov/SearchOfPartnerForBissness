import { Autocomplete, TextField } from '@mui/material';
import { useAutoComplateModel } from '../model/useAutoComplateModel';
import { TPropsAutoComplate } from '../types/autocomplate.type';

export const SAutoComplate = (props: TPropsAutoComplate) => {
  const {
    options,
    getOptionLabel,
    filterOptions,
    isOptionEqualToValue,
  } = useAutoComplateModel({
    options: props.options,
    itemValue: props.itemValue,
    itemTitle: props.itemTitle,
  });

  return (
    <Autocomplete
      options={options}
      size={props.size}
      fullWidth={props.fullWidth ?? true}
      filterOptions={filterOptions}
      renderInput={(params) => (
        <TextField
          {...params}
          label={props.label}
          size={props.size}
        />
      )}
      onChange={(_, value) => props.onChange(props.returnObject ? value : value?.[props?.itemValue ?? 'value'] ?? value)}
      value={props.value}
      id={props.id}
      getOptionLabel={getOptionLabel}
      isOptionEqualToValue={isOptionEqualToValue}
      renderOption={(liProps, option) => {
        if (props.renderOption) {
          return props.renderOption(liProps, option);
        }
        return <li {...liProps}>{getOptionLabel(option)}</li>;
      }}
      disabled={props.disabled ?? false}
    />
  );
};