import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Container,
  IconButton,
  Theme,
  Badge,
} from '@mui/material';
import { Chat, Menu as MenuIcon, MoreVert } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/config';
import logo from '@/assets/images/logoPS.svg';
import { AvatarUser } from '@/widgets/user/avatarUser';
import { ButtonVerification } from '@/widgets/ButtonVerification/ButtonVerification';
import { MenuElement } from '@/widgets/MenuElement';
import { useHeader } from '../model/useHeader';

/**
 * Компонент шапки приложения
 */
export const Header = () => {
  const { menuItems, location, theme, isMobile, authUser, menuItemsAuthUser, unreadTotal } =
    useHeader();
  const navigate = useNavigate();
  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: '#fff',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        color: '#333',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          <Box
            component={Link}
            to={ROUTES.HOME}
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
            }}
          >
            <img src={logo} alt="logo" style={{ height: 50, width: 'auto' }} />
          </Box>

          {isMobile ? (
            <MenuElement
              menuItems={menuItems}
              customElementMenu={[
                <ButtonVerification>
                  <AvatarUser
                    firstName={authUser?.firstName!}
                    lastName={authUser?.lastName!}
                    photo={authUser?.photo || ''}
                    alignItems="center"
                    textSize="body1"
                  />
                </ButtonVerification>,
              ]}
            >
              <IconButton
                edge="end"
                color="inherit"
                aria-label="menu"
                sx={{ color: '#333' }}
              >
                <MenuIcon />
              </IconButton>
            </MenuElement>
          ) : (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              {menuItems.map(item => (
                <Button
                  key={item.path}
                  component={item.path.startsWith('#') ? 'a' : Link}
                  to={item.path.startsWith('#') ? undefined : item.path}
                  href={item.path.startsWith('#') ? item.path : undefined}
                  sx={{
                    color:
                      location.pathname === item.path
                        ? (theme as Theme).palette.primary.main
                        : '#333',
                    fontWeight: location.pathname === item.path ? 600 : 400,
                    textTransform: 'none',
                    fontSize: '1rem',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      color: (theme as Theme).palette.primary.main,
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
              <ButtonVerification>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {authUser?.id !== 0 && (
                    <IconButton onClick={() => navigate(ROUTES.MESSAGES)}>
                      <Badge badgeContent={unreadTotal} color="primary">
                        <Chat />
                      </Badge>
                    </IconButton>
                  )}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AvatarUser
                      firstName={authUser?.firstName!}
                      lastName={authUser?.lastName!}
                      photo={authUser?.photo || ''}
                      alignItems="center"
                      textSize="body1"
                    />
                    <MenuElement menuItems={menuItemsAuthUser}>
                      <IconButton>
                        <MoreVert />
                      </IconButton>
                    </MenuElement>
                  </Box>
                </Box>
              </ButtonVerification>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};
