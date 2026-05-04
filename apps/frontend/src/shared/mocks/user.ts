import { UserShared } from "../types/user.type";

export const mockUsers: UserShared[] = [
    {
      id: 101,
      photo: 'https://randomuser.me/api/portraits/women/75.jpg',
      firstName: 'Иван',
      lastName: 'Петров',
      patronimic: 'Сергеевич',
    },
    {
      id: 102,
      photo: 'https://randomuser.me/api/portraits/women/1.jpg',
      firstName: 'Мария',
      lastName: 'Козлова',
      patronimic: 'Андреевна',
    },
    {
      id: 103,
      photo: 'https://randomuser.me/api/portraits/man/75.jpg',
      firstName: 'Алексей',
      lastName: 'Сидоров',
      patronimic: 'Иванович',
    },
    {
      id: 104,
      photo: 'https://randomuser.me/api/portraits/women/3.jpg',
      firstName: 'Елена',
      lastName: 'Новикова',
      patronimic: 'Дмитриевна',
    },
  ] as const;