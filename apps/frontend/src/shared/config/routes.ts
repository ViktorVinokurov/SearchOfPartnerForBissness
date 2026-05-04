// Константы маршрутов приложения
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PROFILE: '/profile',
  CATEGORY_SEARCH: '/category-search',
  CATEGORY_SEARCH_WITH_PARAMS: '/category-search/:categoryId',
  PROPOSAL: '/category-search/:categoryId/:idProposal',
  MESSAGES: '/messages',
  MESSAGES_TO_PROPOSAL: '/messages/:idProposal',
  ADMIN: '/admin',
  ADMIN_PAGES: '/admin/:page',
  ADMIN_USERS: '/admin/users',
  ADMIN_CATEGORIES: '/admin/categories',
  ADMIN_TASKS: '/admin/tasks',
  ADMIN_MESSAGES: '/admin/messages',
  ADMIN_SETTINGS: '/admin/settings',
  ADMIN_LOGS: '/admin/logs',
  ADMIN_NOTIFICATIONS: '/admin/notifications',
  CREATE_CONTRACT: '/create-contract',
} as const;

export type RouteKeys = keyof typeof ROUTES;
export type RouteValues = (typeof ROUTES)[RouteKeys];
