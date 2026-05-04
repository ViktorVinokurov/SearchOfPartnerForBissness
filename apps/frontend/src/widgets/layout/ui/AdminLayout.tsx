import {
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { MoreVert } from '@mui/icons-material';
import { Link, Outlet } from 'react-router-dom';
import { MenuElement } from '@/widgets/MenuElement';
import { ADMIN_MENU_ITEMS, useAdminLayout } from '../model/useAdminLayout';

const DRAWER_WIDTH = 280;

export const AdminLayout = () => {
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    location,
    theme,
    isMobile,
    userNameToShow,
    userInitial,
    userPhoto,
    menuItemsAuthUser,
  } = useAdminLayout();

  const drawerContent = (
    <Box sx={{ height: '100%' }}>
      <Toolbar>
        <Typography variant="h6" fontWeight={600}>
          Админ-панель
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {ADMIN_MENU_ITEMS.map(item => (
          <ListItemButton
            key={item.path}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f7f8fa' }}>
      <AppBar
        position="fixed"
        color="inherit"
        elevation={1}
        sx={{
          zIndex: theme.zIndex.drawer + 1,
          borderBottom: '1px solid #eceff4',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isMobile && (
              <IconButton onClick={() => setIsMobileMenuOpen(true)} edge="start">
                <MenuIcon />
              </IconButton>
            )}
            <Typography variant="h6" fontWeight={600}>
              Панель администратора
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar src={userPhoto}>{userInitial}</Avatar>
            <Typography variant="body1">{userNameToShow}</Typography>
            <MenuElement menuItems={menuItemsAuthUser}>
              <IconButton>
                <MoreVert />
              </IconButton>
            </MenuElement>
          </Box>
        </Toolbar>
      </AppBar>

      {isMobile ? (
        <Drawer
          open={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          variant="temporary"
          ModalProps={{ keepMounted: true }}
          sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH } }}
        >
          {drawerContent}
        </Drawer>
      ) : (
        <Drawer
          open
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      <Box
        component="main"
        sx={{
        //   flexGrow: 1,
          p: 3,
        //   ml: isMobile ? 0 : `100%`,
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};
