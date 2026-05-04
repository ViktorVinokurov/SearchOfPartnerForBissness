import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import { selectCurrentUser, selectIsAuth } from '@/entities/users';
import { AdminLayout, Layout } from '@/widgets/layout';
import { AdminUsersPage } from '@/pages/admin';
import { HomePage } from '@/pages/home/home';
import { ROUTES } from '@/shared/config';
import { useAppSelector } from '@/shared/store';
import { ReactNode } from 'react';

const RouterHydrateFallback = () => (
  <div style={{ padding: 16 }}>Загрузка...</div>
);

const AdminRoute = () => {
  const isAuth = useAppSelector(selectIsAuth);
  const user = useAppSelector(selectCurrentUser);
  const normalizedRole = user?.role?.includes('1') || false;
  if (!isAuth || !normalizedRole) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <AdminLayout />;
};

const AuthRoute = ({ children }: { children: ReactNode }) => {
  const isAuth = useAppSelector(selectIsAuth);

  if (!isAuth) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <>{children}</>;
};

/**
 * Конфигурация роутера приложения
 */
const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    Component: Layout,
    HydrateFallback: RouterHydrateFallback,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: ROUTES.ABOUT,
        lazy: async () => {
          const { AboutPage } = await import('@/pages/AboutPage');
          return { Component: AboutPage };
        },
      },
      {
        path: ROUTES.CATEGORY_SEARCH,
        lazy: async () => {
          const { CategorySearch } = await import('@/pages/categorySearch');
          return { Component: CategorySearch };
        },
      },
      {
        path: ROUTES.CATEGORY_SEARCH_WITH_PARAMS,
        lazy: async () => {
          const { ProposalsList } = await import('@/pages/proposalsList');
          return { Component: ProposalsList };
        },
      }, 
      {
        path: ROUTES.PROPOSAL,
        lazy: async () => {
          const { Proposal } = await import('@/pages/proposal');
          return { Component: Proposal };
        },
      },
      {
        path: ROUTES.MESSAGES,
        lazy: async () => {
          const { MessagesList } = await import('@/pages/messages');
          return {
            Component: () => (
              <AuthRoute>
                <MessagesList />
              </AuthRoute>
            ),
          };
        },
      },
      {
        path: ROUTES.MESSAGES_TO_PROPOSAL,
        lazy: async () => {
          const { MessagesList } = await import('@/pages/messages');
          return {
            Component: () => (
              <AuthRoute>
                <MessagesList />
              </AuthRoute>
            ),
          };
        },
      },
      {
        path: ROUTES.PROFILE,
        lazy: async () => {
          const { ProfileUser } = await import('@/pages/profileUser');
          return {
            Component: () => (
              <AuthRoute>
                <ProfileUser />
              </AuthRoute>
            ),
          };
        },
      },
      {
        path: ROUTES.CREATE_CONTRACT,
        lazy: async () => {
          const { CreateContract } = await import('@/pages/createContract');
          return {
            Component: () => (
              <AuthRoute>
                <CreateContract />
              </AuthRoute>
            ),
          };
        },
      },
      {
        path: '*',
        lazy: async () => {
          const { NotFoundPage } = await import('@/pages/notFound');
          return { Component: NotFoundPage };
        },
      },
    ],
  },
  {
    path: ROUTES.ADMIN,
    Component: AdminRoute,
    HydrateFallback: RouterHydrateFallback,
    children: [
      {
        index: true,
        Component: () => <Navigate to={ROUTES.ADMIN_USERS} replace />,
      },
      {
        path: ROUTES.ADMIN_PAGES,
        Component: AdminUsersPage,
      },
    ],
  },
]);

/**
 * Компонент роутера
 */
export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
