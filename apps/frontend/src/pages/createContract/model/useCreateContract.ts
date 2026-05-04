import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { useSAlert } from '@/widgets/SAlert';
import { getRussianCities } from '../api';
import { createProposal, type CreateProposalPayload } from '@/entities/proposals'; 
import { CreateContractFormValues, SelectOption } from '../types/createContract.type';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/config';
const DOCUMENT_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];

const DOCUMENT_EXTENSIONS = ['.pdf', '.doc', '.docx', '.xls', '.xlsx'];

const hasAllowedDocumentFormat = (file?: File | null): boolean => {
  if (!file) {
    return false;
  }

  const normalizedName = file.name.toLowerCase();
  const hasAllowedExtension = DOCUMENT_EXTENSIONS.some(ext => normalizedName.endsWith(ext));
  const hasAllowedMime = DOCUMENT_MIME_TYPES.includes(file.type);

  return hasAllowedExtension || hasAllowedMime;
};

const createContractSchema = yup
  .object({
    categoryId: yup
      .number()
      .typeError('Выберите категорию')
      .required('Выберите категорию'),
    title: yup
      .string()
      .max(150, 'Максимум 150 символов')
      .required('Укажите наименование предложения'),
    investmentAmount: yup
      .number()
      .typeError('Укажите сумму инвестиций')
      .min(1, 'Сумма должна быть больше 0')
      .required('Укажите сумму инвестиций'),
    city: yup
      .object({
        label: yup.string().required(),
        value: yup.string().required(),
      })
      .nullable()
      .required('Выберите город'),
    description: yup
      .string()
      .min(30, 'Минимум 30 символов')
      .max(5000, 'Максимум 5000 символов')
      .required('Добавьте описание предложения'),
    financialModel: yup
      .mixed<File>()
      .required('Финансовая модель обязательна')
      .test(
        'file-format',
        'Разрешены файлы PDF, Word или Excel',
        value => hasAllowedDocumentFormat(value),
      ),
    businessPlan: yup
      .mixed<File>()
      .required('Бизнес-план обязателен')
      .test(
        'file-format',
        'Разрешены файлы PDF, Word или Excel',
        value => hasAllowedDocumentFormat(value),
      ),
    projectPresentation: yup
      .mixed<File>()
      .nullable()
      .default(null)
      .test(
        'optional-file-format',
        'Разрешены файлы PDF, Word или Excel',
        value => !value || hasAllowedDocumentFormat(value),
      ),
  })
  .required();

const defaultValues: CreateContractFormValues = {
  categoryId: '',
  title: '',
  investmentAmount: '',
  city: null,
  description: '',
  financialModel: null,
  businessPlan: null,
  projectPresentation: null,
};

export const useCreateContract = () => {
  const navigate = useNavigate();
  const { showSAlert } = useSAlert();
  const [cities, setCities] = useState<SelectOption[]>([]);
  const [isCitiesLoading, setIsCitiesLoading] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateContractFormValues>({
    resolver: yupResolver(createContractSchema) as any,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    shouldFocusError: true,
    defaultValues,
  });

  useEffect(() => {
    let isMounted = true;
    setIsCitiesLoading(true);

    getRussianCities()
      .then(response => {
        if (!isMounted) {
          return;
        }

        if (response.success) {
          setCities(response.data);
        } else {
          setCities([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsCitiesLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const cityOptions = useMemo(
    () => cities.map(city => ({ label: city.label, value: city.value })),
    [cities],
  );

  const handleFileChange = (fieldName: 'financialModel' | 'businessPlan' | 'projectPresentation') => (file: File | null) => {
    setValue(fieldName, file, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const onValidSubmit = async (values: CreateContractFormValues) => {
    if (!values.city || !values.financialModel || !values.businessPlan) {
      return;
    }

    const payload: CreateProposalPayload = {
      categoryId: Number(values.categoryId),
      title: values.title,
      investmentAmount: Number(values.investmentAmount),
      city: String(values.city.value),
      description: values.description,
      financialModel: values.financialModel,
      businessPlan: values.businessPlan,
      projectPresentation: values.projectPresentation ?? undefined,
    };

    const response = await createProposal(payload);
    if (response.success) {
      showSAlert('Предложение о сотрудничестве создано', 'success');
      reset(defaultValues);
      navigate(ROUTES.PROFILE);
      return;
    }

    showSAlert('Не удалось создать предложение', 'error');
  };

  const onInvalidSubmit = () => {
    showSAlert('Проверьте корректность заполнения формы', 'error');
  };

  return {
    control,
    errors,
    cityOptions,
    isCitiesLoading,
    isSubmitting,
    handleSubmit: handleSubmit(onValidSubmit, onInvalidSubmit),
    reset,
    handleFileChange,
  };
};
