import { TFields, TRowTable } from '../types/table.type';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useSAlert } from '@/widgets/SAlert';
import { useEffect, useMemo } from 'react';
export const useFormModal = (form: {
  open: boolean;
  onClose: (values?: TRowTable) => Promise<void>;
  fields: TFields[];
  data: TRowTable;
}) => {
  const { showSAlert } = useSAlert();
  const buildFormValues = (sourceData: TRowTable) => {
    return form.fields.reduce((acc: TRowTable, field: TFields) => {
      const currentValue = sourceData?.[field.keyName];

      if (currentValue !== undefined && currentValue !== null) {
        acc[field.keyName] = currentValue;
        return acc;
      }

      switch (field.component) {
        case 'checkbox':
          acc[field.keyName] = false;
          break;
        case 'file':
          acc[field.keyName] = '';
          break;
        case 'number':
          acc[field.keyName] = '';
          break;
        case 'select':
          acc[field.keyName] = field.multiple ? [] : '';
          break;
        default:
          acc[field.keyName] = '';
      }

      return acc;
    }, {});
  };

  const initialValues = useMemo<TRowTable>(
    () => buildFormValues(form.data ?? {}),
    [form.data, form.fields]
  );
  const generateSchema = (fields: TFields[]) => {
    return fields.reduce((acc: Record<string, yup.Schema<any>>, item: TFields) => {
      acc[item.keyName] = item.rules ?? yup.mixed().nullable().notRequired();
      return acc;
    }, {});
  };
  const formSchema = yup.object(generateSchema(form.fields));

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(formSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    shouldFocusError: true,
    defaultValues: initialValues,
  });

  useEffect(() => {
    if (form.open) {
      reset(buildFormValues(form.data ?? {}));
    }
  }, [form.open, form.data, form.fields, reset]);
  const handleCancel = () => {
    reset(initialValues);
    form.onClose();
  };
  const onValidSubmit = async (values: TRowTable) => {
    console.log(values);
    form.onClose(values);
  };
  const onInvalid = (formErrors: unknown) => {
    console.log('RHF invalid:', formErrors);
    showSAlert('Ошибка при заполнении формы', 'error');
  };
  const onSubmit = handleSubmit(onValidSubmit, onInvalid);

  return {
    onSubmit,
    isSubmitting,
    errors,
    handleSubmit,
    handleCancel,
    control,
  };
};
