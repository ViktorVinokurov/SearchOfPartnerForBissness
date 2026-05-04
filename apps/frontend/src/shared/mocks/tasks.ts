import { TaskList } from '@/shared/types/task.type';
import { mockUsers } from './user';

export type TaskListWithFiles = TaskList & { files?: string[] };

export const tasksMock: TaskListWithFiles[] = [
  {
    id: 1,
    title: 'Ищу партнёра для интернет-магазина',
    description: 'Есть идея и частично готовый продукт. Ищу соучредителя с опытом в e-commerce и маркетинге',
    city: 'Москва',
    userCreated: mockUsers[0],
    created_at: '2025-01-15T10:00:00Z',
    status: 0,
    files: ['Бизнес_план.pdf', 'Финансовая_модель.pdf', 'Презентация_проекта.pdf'],
  },
  {
    id: 2,
    title: 'Ищу партнёра в IT-стартап',
    description: 'Ищу технического соучредителя для разработки SaaS-продукта. У меня — продукт и клиенты, нужен разработка и экспертиза',
    city: 'Санкт-Петербург',
    userCreated: mockUsers[1],
    created_at: '2025-01-20T14:30:00Z',
    status: 1,
    files: ['Питч_дека.pdf'],
  },
  {
    id: 3,
    title: 'Ищу партнёра для кофейни',
    description: 'Ищу партнёра с опытом в HoReCa для открытия кофейни. Есть помещение и концепция, нужны инвестиции и операционка',
    city: 'Екатеринбург',
    userCreated: mockUsers[2],
    created_at: '2025-02-01T09:15:00Z',
    status: 0,
  },
  {
    id: 4,
    title: 'Ищу партнёра в консалтинг',
    description: 'Юрист с практикой ищу партнёра для агентства корпоративного права. Равная доля, разделение зон ответственности',
    city: 'Москва',
    userCreated: mockUsers[0],
    created_at: '2025-02-02T16:45:00Z',
    status: 1,
  },
  {
    id: 5,
    title: 'Ищу партнёра для маркетингового агентства',
    description: 'Ищу партнёра с экспертизой в таргете и контексте. Есть клиентская база и продажи, нужен второй основатель',
    city: 'Санкт-Петербург',
    userCreated: mockUsers[3],
    created_at: '2025-02-03T11:00:00Z',
    status: 0,
  },
];
