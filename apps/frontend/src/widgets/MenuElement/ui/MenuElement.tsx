import { Menu, MenuItem } from '@mui/material';
import { Link } from 'react-router-dom';
import { useMenu } from '../model/useMenu';
import type { TMenuElement } from '../types/MenuElement.type';

export const MenuElement = ({
  children,
  menuItems,
  customElementMenu,
}: {
  children: React.ReactNode;
  menuItems: TMenuElement[];
  customElementMenu?: React.ReactNode[];
}) => {
  const { anchorEl, open, handleMenuOpen, handleClose, location } = useMenu();
  const visibleMenu = menuItems.filter(menu => menu.visible);
  return (
    <>
      <div onClick={handleMenuOpen}>{children}</div>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose()}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        {visibleMenu.map(menu => {
          const key = `${menu.label}-${menu.path ?? 'action'}`;
          const isAnchor = Boolean(menu.path?.startsWith('#'));

          if (menu.path) {
            return (
              <MenuItem
                key={key}
                component={isAnchor && menu.path ? 'a' : Link}
                to={menu.path}
                onClick={() => handleClose(menu.cb)}
                selected={location.pathname === menu.path}
              >
                {menu.label}
              </MenuItem>
            );
          }

          return (
            <MenuItem key={key} onClick={() => handleClose(menu.cb)}>
              {menu.label}
            </MenuItem>
          );
        })}
        {customElementMenu?.map(element => element)}
      </Menu>
    </>
  );
};
