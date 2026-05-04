import { Box, IconButton, InputAdornment, TextField } from '@mui/material';
import { useColorPickerModel } from '../model/useColorPickerModel';
import { TPropsColorPicker } from '../types/color-picker.type';

export const SColorPicker = ({
  label,
  size = 'small',
  name,
  value,
  error,
  helperText,
  onBlur,
  onChange,
  disabled,
  fullWidth = true,
}: TPropsColorPicker) => {
  const {
    nativeColorInputRef,
    normalizedColor,
    openNativeColorPicker,
    handlePickColor,
  } = useColorPickerModel({
    value,
    disabled: Boolean(disabled),
    onChange,
  });

  return (
    <>
      <TextField
        id={name}
        name={name}
        fullWidth={fullWidth}
        label={label}
        variant="outlined"
        size={size}
        value={normalizedColor}
        onBlur={onBlur}
        onClick={openNativeColorPicker}
        error={error}
        helperText={helperText}
        disabled={disabled}
        InputProps={{
          readOnly: true,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                size="small"
                onClick={openNativeColorPicker}
                sx={{ p: 0.5 }}
                disabled={disabled}
              >
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: 0.75,
                    border: '1px solid rgba(0,0,0,0.18)',
                    backgroundColor: normalizedColor,
                  }}
                />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <Box
        component="input"
        ref={nativeColorInputRef}
        type="color"
        value={normalizedColor}
        onChange={event => handlePickColor(event.target.value)}
        sx={{
          position: 'absolute',
          width: 0,
          height: 0,
          opacity: 0,
          pointerEvents: 'none',
        }}
      />
    </>
  );
};