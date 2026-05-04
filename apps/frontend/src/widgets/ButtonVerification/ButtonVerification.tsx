import { selectIsAuth } from '@/entities/users';
import { useAppSelector } from '@/shared/store';
import { Button, useTheme } from '@mui/material';
import { Auth } from '../Auth';
import { JSX, useState } from 'react';

type AuthTab = 'login' | 'register';

export const ButtonVerification = ({ children }: { children: JSX.Element }) => {
  const theme = useTheme();
  const isAuth = useAppSelector(selectIsAuth);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTab>('login');
  const handleAuthOpen = (tab: AuthTab) => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };

  const handleAuthClose = () => {
    setIsAuthOpen(false);
  };
  return (
    <>
      {isAuth ? (
        children
      ) : (
        <>
          <Button
            variant="contained"
            sx={{
              backgroundColor: theme.palette.primary.main,
              color: '#fff',
              textTransform: 'none',
              px: 3,
              '&:hover': {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
            onClick={() => handleAuthOpen('login')}
          >
            Войти
          </Button>
          <Button
            variant="outlined"
            sx={{
              px: 3,
              ml:1,
              '&:hover': {
                backgroundColor: theme.palette.primary.dark,
                color: '#fff',
              },
            }}
            onClick={() => handleAuthOpen('register')}
          >
            Регистрация
          </Button>
        </>
      )}
      <Auth open={isAuthOpen} onClose={handleAuthClose} initialTab={authTab} />
    </>
  );
};
