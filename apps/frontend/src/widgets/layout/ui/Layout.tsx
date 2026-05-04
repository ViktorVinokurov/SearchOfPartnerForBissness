import { Outlet } from 'react-router-dom';
import { Header } from '@/widgets/header';

/**
 * Основной layout компонент приложения
 * Использует Outlet для отображения дочерних роутов
 */
export const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};
