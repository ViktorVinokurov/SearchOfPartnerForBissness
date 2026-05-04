import { useState, type FormEvent } from 'react';
import { authApi } from '../api';
import { useDispatch } from 'react-redux';
import { setUser } from '@/entities/users';

type UseAuthParams = {
  onSuccess?: () => void;
};

export const useAuth = ({ onSuccess }: UseAuthParams = {}) => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const authUser = await authApi.login({ login, password });
    dispatch(setUser(authUser.data.user));
    onSuccess?.();
  };

  return {
    login,
    password,
    setLogin,
    setPassword,
    handleSubmit,
  };
};
