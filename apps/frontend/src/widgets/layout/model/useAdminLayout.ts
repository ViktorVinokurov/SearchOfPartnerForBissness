import { useState } from 'react';
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useLocation, useNavigate } from 'react-router-dom';
import { clearUser, selectCurrentUser } from '@/entities/users';
import { authApi } from '@/features/auth';
import { ROUTES } from '@/shared/config';
import { persistor, useAppDispatch, useAppSelector } from '@/shared/store';
import type { TMenuElement } from '@/widgets/MenuElement';

export const ADMIN_MENU_ITEMS = [
  { label: 'Пользователи', path: ROUTES.ADMIN_PAGES.replace(':page', 'users') },
  { label: 'Категории', path: ROUTES.ADMIN_PAGES.replace(':page', 'categories') },
  { label: 'Роли', path: ROUTES.ADMIN_PAGES.replace(':page', 'roles') },
  { label: 'Статусы', path: ROUTES.ADMIN_PAGES.replace(':page', 'statuses') },
];

export const useAdminLayout = () => {
  const dispatch = useAppDispatch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const user = useAppSelector(selectCurrentUser);

  const userFullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim();
  const userNameToShow = userFullName || 'Администратор';
  const userInitial = userNameToShow.charAt(0).toUpperCase();
  const userPhoto = typeof user?.photo === 'string' ? user.photo : undefined;
  const menuItemsAuthUser: TMenuElement[] = [
    { label: 'Вернуться на сайт', path: ROUTES.HOME, visible: true },
    {
      label: 'Выйти',
      cb: async () => {
        dispatch(clearUser());
        await authApi.logout();
        await persistor.purge();
        navigate(ROUTES.HOME);
      },
      visible: true,
    },
  ];

  return {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    location,
    theme,
    isMobile,
    userNameToShow,
    userInitial,
    userPhoto,
    menuItemsAuthUser,
  };
};
