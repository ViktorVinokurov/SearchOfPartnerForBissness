import { redirect, type LoaderFunctionArgs } from 'react-router-dom';
import { selectCurrentUser, selectIsAuth } from '@/entities/users';
import { ROUTES } from '@/shared/config';
import { store } from '@/shared/store';

export const authMiddleware = (_: LoaderFunctionArgs) => {
  const isAuth = selectIsAuth(store.getState());

  if (!isAuth) {
    throw redirect(ROUTES.HOME);
  }

  return null;
};

export const adminMiddleware = (_: LoaderFunctionArgs) => {
  const state = store.getState();
  const isAuth = selectIsAuth(state);
  const user = selectCurrentUser(state);
  if (!isAuth) {
    throw redirect(ROUTES.HOME);
  }
  console.log(user?.role);

  const isAdmin = user?.role?.includes('1') || false;

  if (!isAdmin) {
    throw redirect(ROUTES.HOME);
  }

  return null;
};