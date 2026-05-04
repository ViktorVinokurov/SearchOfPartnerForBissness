import { clearUser, selectCurrentUser, selectIsAuth } from '@/entities/users';
import { ROUTES } from '@/shared/config';
import { useAppDispatch, useAppSelector, persistor } from '@/shared/store';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { authApi } from '@/features/auth';
import { TMenuElement } from '@/widgets/MenuElement';
import {
  disconnectChatSocket,
  useChatUnreadListener,
  type ChatUnreadByThread,
  type ChatUnreadPayload,
} from '@/shared/lib/socket';
import { useCallback, useState } from 'react';
export const useHeader = () => {

  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate()
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [unreadTotal, setUnreadTotal] = useState(0);
  const [unreadByThread, setUnreadByThread] = useState<ChatUnreadByThread[]>([]);
  const authUser = useAppSelector(selectCurrentUser);
  const isAuth = useAppSelector(selectIsAuth);

  const menuItems = [
    { label: 'О нас', path: ROUTES.ABOUT },
    { label: 'Поиск партнёра', path: ROUTES.CATEGORY_SEARCH },
  ];
  const isAdmin:boolean = authUser?.role?.includes('1') || false;
  const menuItemsAuthUser:TMenuElement[] = [
    { label: 'Профиль', path: ROUTES.PROFILE, visible: true },
    { label: 'Админ-панель', path: ROUTES.ADMIN, visible: isAdmin },
    { label: 'Выйти', cb: async() => {
        dispatch(clearUser())
        disconnectChatSocket()
        await authApi.logout()
        await persistor.purge()
        navigate(ROUTES.HOME)
    }, visible: true },
  ];

  const handleOpenChat = () => {
    navigate(ROUTES.MESSAGES);
  };

  const onUnread = useCallback((data: ChatUnreadPayload) => {
    setUnreadTotal(data.total);
    setUnreadByThread(data.byThread);
  }, []);

  useChatUnreadListener(isAuth, onUnread);
  return {
    menuItems,
    location,
    theme,
    isMobile,
    authUser,
    menuItemsAuthUser,
    handleOpenChat,
    unreadTotal,
    unreadByThread,
  };
};
