import { Controller, Control, FieldErrors } from 'react-hook-form';
import { CreateContractFormValues } from '../../types/createContract.type';
import { SInput } from '@/widgets/form';

type ContractDescriptionFieldProps = {
  control: Control<CreateContractFormValues>;
  errors: FieldErrors<CreateContractFormValues>;
};

export const ContractDescriptionField = ({
  control,
  errors,
}: ContractDescriptionFieldProps) => {
  return (
    <Controller
      control={control}
      name="description"
      render={({ field }) => (
        <SInput
          label="Описание предложения"
          multiline
          rows={6}
          placeholder="Опишите условия сотрудничества, преимущества и ожидаемый формат партнерства"
          value={field.value}
          onChange={field.onChange}
          onBlur={field.onBlur}
          error={Boolean(errors.description)}
          helperText={errors.description?.message}
        />
      )}
    />
  );
};
