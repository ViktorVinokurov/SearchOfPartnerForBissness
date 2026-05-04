import { selectCurrentUser, setUser } from '@/entities/users';
import { useAppDispatch, useAppSelector } from '@/shared/store';
import { useRef, useState, useMemo, useEffect, ChangeEvent } from 'react';
import { ProfileFormValues } from '../types/profile.type';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useSAlert } from '@/widgets/SAlert';
import { updateUser } from '../api';
import { User } from '@/entities/users/types';

const updateUserSchema: yup.ObjectSchema<ProfileFormValues> = yup
  .object({
    photo: yup.mixed<File>().required('Выберите фото'),
    firstName: yup
      .string()
      .max(100, 'Имя: Максимум 100 символов')
      .required('Укажите имя'),
    lastName: yup
      .string()
      .max(100, 'Фамилия: Максимум 100 символов')
      .required('Укажите фамилию'),
    patronimic: yup
      .string()
      .max(100, 'Отчество: Максимум 100 символов')
      .required('Укажите отчество'),
    email: yup
      .string()
      .email('Email: Некорректный формат email')
      .required('Укажите email'),
    phone: yup
      .string()
      .max(30, 'Телефон: Максимум 30 символов')
      .required('Укажите телефон'),
  })
  .required();

export const useProfile = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [photoLoadError, setPhotoLoadError] = useState(false);
  const [selectedPhotoFile, setSelectedPhotoFile] = useState<File | null>(null);
  const { showSAlert } = useSAlert();
  const initialValues = useMemo<ProfileFormValues>(
    () => ({
      photo: typeof user?.photo === 'string' ? user.photo : '',
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      patronimic: user?.patronimic ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
    }),
    [user]
  );
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: yupResolver(updateUserSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    shouldFocusError: true,
    defaultValues: initialValues,
  });

  const firstName = watch('firstName');
  const lastName = watch('lastName');
  const patronimic = watch('patronimic');
  const email = watch('email');
  const phone = watch('phone');
  const photo = watch('photo');

  const formValues: ProfileFormValues = {
    firstName: firstName ?? '',
    lastName: lastName ?? '',
    patronimic: patronimic ?? '',
    email: email ?? '',
    phone: phone ?? '',
    photo: photo ?? '',
  };

  useEffect(() => {
    if (!isEditing) {
      reset(initialValues);
      setSelectedPhotoFile(null);
    }
  }, [initialValues, isEditing]);

  useEffect(() => {
    setPhotoLoadError(false);
  }, [photo]);

  const handleEdit = () => {
    reset(initialValues);
    setSelectedPhotoFile(null);
    setIsEditing(true);
  };

  const handleCancel = () => {
    reset(initialValues);
    setSelectedPhotoFile(null);
    setIsEditing(false);
  };

  const onValidSubmit = async (values: ProfileFormValues) => {
    if (!user) {
      setIsEditing(false);
      return;
    }
    const payload: ProfileFormValues = {
      ...values,
      photo: selectedPhotoFile ?? values.photo,
    };

    const response = await updateUser(user.id, payload);
    if (response.success) {
      dispatch(
        setUser({
          ...user,
          ...(response.data as User),
        }),
      );
      showSAlert('Данные успешно обновлены', 'success');
    } else {
      showSAlert('Ошибка при обновлении данных', 'error');
    }
    setIsEditing(false);
  };
  const onInvalid = (formErrors: unknown) => {
    console.log('RHF invalid:', formErrors);
    showSAlert('Ошибка при заполнении формы', 'error');
  };
  const onSubmit = handleSubmit(onValidSubmit, onInvalid);

  const handlePhotoBoxClick = () => {
    if (isEditing) {
      photoInputRef.current?.click();
    }
  };

  const handlePhotoSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }
    setSelectedPhotoFile(file);
    setValue('photo', file);
    event.target.value = '';
  };

  const fullName = useMemo(() => {
    return [lastName, firstName, patronimic].filter(Boolean).join(' ');
  }, [lastName, firstName, patronimic]);

  const photoSrc = formValues.photo;
  const hasValidPhoto = Boolean(photoSrc) && !photoLoadError;

  return {
    register,
    errors,
    onSubmit,
    isSubmitting,

    photoInputRef,
    handlePhotoBoxClick,
    handlePhotoSelect,
    fullName,
    hasValidPhoto,
    isEditing,
    handleEdit,
    handleCancel,
    formValues,
    photoSrc,
    user,
  };
};
