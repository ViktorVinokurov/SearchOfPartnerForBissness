import { Controller, Control, FieldErrors } from 'react-hook-form';
import { Box, Grid, Typography } from '@mui/material';
import { SAutoComplate, SInput, SNumber, SSelect } from '@/widgets/form';
import { getContractCategories } from '../../api';
import { CreateContractFormValues, SelectOption } from '../../types/createContract.type';

type ContractMainFieldsProps = {
  control: Control<CreateContractFormValues>;
  errors: FieldErrors<CreateContractFormValues>;
  cityOptions: SelectOption[];
  isCitiesLoading: boolean;
};

export const ContractMainFields = ({
  control,
  errors,
  cityOptions,
  isCitiesLoading,
}: ContractMainFieldsProps) => {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          control={control}
          name="categoryId"
          render={({ field }) => (
            <SSelect
              label="Категория предложения"
              size="small"
              fetchData={getContractCategories}
              itemTitle="title"
              itemValue="id"
              value={field.value}
              onChange={field.onChange}
              helperText={String(errors.categoryId?.message ?? '')}
              error={Boolean(errors.categoryId)}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          control={control}
          name="title"
          render={({ field }) => (
            <SInput
              label="Наименование предложения"
              size="small"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={Boolean(errors.title)}
              helperText={errors.title?.message}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          control={control}
          name="investmentAmount"
          render={({ field }) => (
            <SNumber
              label="Сумма инвестиций (₽)"
              size="small"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={Boolean(errors.investmentAmount)}
              helperText={String(errors.investmentAmount?.message ?? '')}
              inputProps={{ min: 0, step: 1000 }}
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Controller
          control={control}
          name="city"
          render={({ field }) => (
            <Box>
              <SAutoComplate
                id="contract-city"
                name="city"
                label="Место предложения (город)"
                size="small"
                options={cityOptions}
                itemTitle="label"
                itemValue="value"
                returnObject
                value={field.value}
                onChange={field.onChange}
                disabled={isCitiesLoading}
              />
              {errors.city?.message ? (
                <Typography variant="caption" color="error.main" sx={{ mt: 0.5, display: 'block' }}>
                  {String(errors.city.message)}
                </Typography>
              ) : null}
            </Box>
          )}
        />
      </Grid>
    </Grid>
  );
};
