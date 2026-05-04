import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Stack,
  Button,
} from '@mui/material';
import { TFields, TRowTable } from '../types/table.type';
import { DynamicComponent } from './DynamicComponent';
import { useFormModal } from '../model/useFormModal';
import { Controller } from 'react-hook-form';
export const FormsModal = ({
  open,
  onClose,
  fields,
  data,
  title,
}: {
  open: boolean;
  onClose: (values?: TRowTable) => Promise<void>;
  fields: TFields[];
  data: TRowTable;
  title: string;
}) => {
  const { onSubmit, handleCancel, isSubmitting, errors, control } =
    useFormModal({
      open,
      onClose,
      fields,
      data,
    });
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Stack component="form" onSubmit={onSubmit} noValidate>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {fields.map(field => (
              <Grid
                key={field.keyName}
                size={field.grid ?? { xs: 12 }}
                sx={field.sx}
              >
                <Controller
                  name={field.keyName}
                  control={control}
                  render={({ field: rhfField }) => (
                    <DynamicComponent
                      component={field.component}
                      label={field.label}
                      {...(field.props ?? {})}
                      {...(field.component === 'select'
                        ? {
                            fetchData: field.fetchData,
                            itemTitle: field.itemTitle,
                            itemValue: field.itemValue,
                            multiple: field.multiple,
                          }
                        : {})}
                      {...(field.component === 'autoComplete'
                        ? {
                            options: field.options,
                            renderOption: field.renderOption,
                          }
                        : {})}
                      name={rhfField.name}
                      {...(field.component === 'checkbox'
                        ? {
                            checked: Boolean(rhfField.value),
                          }
                        : {
                            value:
                              (rhfField.value as
                                | string
                                | number
                                | Array<string | number>
                                | File
                                | '') ?? '',
                          })}
                      onChange={rhfField.onChange}
                      onBlur={rhfField.onBlur}
                      {...(field.component === 'checkbox'
                        ? {}
                        : {
                            error: !!errors[field.keyName],
                            helperText: String(
                              errors[field.keyName]?.message ?? ''
                            ),
                          })}
                    />
                  )}
                />
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3 }}>
          <Button onClick={handleCancel} color="inherit">
            Отмена
          </Button>
          <Button variant="contained" disabled={isSubmitting} type="submit">
            Сохранить
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
};
