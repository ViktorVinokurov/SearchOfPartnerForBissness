import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { authApi, RegisterRequest } from '../api/authApi';
import { setUser } from '@/entities/users';
import { useDispatch } from 'react-redux';

type UseRegistrationParams = {
  onSuccess?: () => void;
};

type RegisterFormValues = {
  photo?: File;
  firstName: string;
  lastName: string;
  patronimic: string;
  email: string;
  login: string;
  password: string;
  phone: string;
  confirmPassword: string;
};

const initialRegisterForm: RegisterFormValues = {
  firstName: '',
  lastName: '',
  patronimic: '',
  email: '',
  login: '',
  password: '',
  phone: '',
  confirmPassword: '',
};

const registerSchema: yup.ObjectSchema<RegisterFormValues> = yup
  .object({
    photo: yup
      .mixed<File>()
      .test('is-file', 'Выберите фото', value => value instanceof File),
    firstName: yup.string().max(100, 'Максимум 100 символов').required('Укажите имя'),
    lastName: yup.string().max(100, 'Максимум 100 символов').required('Укажите фамилию'),
    patronimic: yup.string().max(100, 'Максимум 100 символов').required('Укажите отчество'),
    email: yup
      .string()
      .email('Некорректный формат email')
      .required('Укажите email'),
    login: yup.string().max(100, 'Максимум 100 символов').required('Укажите логин'),
    password: yup
      .string()
      .min(6, 'Минимум 6 символов')
      .max(255, 'Максимум 255 символов')
      .required('Укажите пароль'),
    phone: yup.string().max(30, 'Максимум 30 символов').required('Укажите телефон'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('password')], 'Пароли не совпадают')
      .required('Повторите пароль'),
  })
  .required();

export const useRegistration = ({ onSuccess }: UseRegistrationParams = {}) => {
  const [photoPreview, setPhotoPreview] = useState('');
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    resetField,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    shouldFocusError: true,
    defaultValues: initialRegisterForm,
  });

  useEffect(() => {
    return () => {
      if (photoPreview.startsWith('blob:')) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  const onSubmit = async ({ confirmPassword: _, photo, ...rest }: RegisterFormValues) => {
    if (!(photo instanceof File)) {
      return;
    }
    const payload: RegisterRequest = { ...rest, photo };
    const registerUser = await authApi.register(payload);
    console.log(registerUser);
    dispatch(setUser(registerUser.data.user));
    onSuccess?.();
  };

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file || !file.type.startsWith('image/')) {
      resetField('photo', { defaultValue: undefined, keepError: false });
      setPhotoPreview('');
      setError('photo', { message: 'Выберите изображение' });
      return;
    }

    if (file.name.length > 255) {
      resetField('photo', { defaultValue: undefined, keepError: false });
      setPhotoPreview('');
      setError('photo', { message: 'Максимум 255 символов' });
      return;
    }

    if (photoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(photoPreview);
    }

    setPhotoPreview(URL.createObjectURL(file));
    setValue('photo', file, {
      shouldValidate: true,
      shouldTouch: true,
      shouldDirty: true,
    });
  };

  const firstName = watch('firstName');
  const lastName = watch('lastName');
  const photo = watch('photo');
  const avatarName = `${firstName?.charAt(0) ?? ''}${lastName?.charAt(0) ?? ''}`.trim();
  const photoText =
    errors.photo?.message || (photo instanceof File ? photo.name : '');

  return {
    register,
    errors,
    isSubmitting,
    photoPreview,
    avatarName,
    photoText,
    handlePhotoChange,
    handleSubmit: handleSubmit(onSubmit),
  };
};
