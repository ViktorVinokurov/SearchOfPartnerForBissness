# Архитектура приложения

## Обзор

Проект переведен в monorepo: фронтенд и бэкенд развиваются в одном репозитории, но как отдельные приложения.

## Структура

```text
apps/
├── frontend/                  # React + Vite
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
└── backend/                   # NestJS API (монолит)
    ├── src/
    │   ├── app.controller.ts
    │   ├── app.service.ts
    │   └── main.ts
    └── package.json

packages/
└── shared/                    # Общие типы и константы
    └── src/
```

## Runtime схема

```text
Browser (frontend) -> /api/* -> NestJS backend -> DB (следующий шаг)
```

## API and ports

- Frontend: `http://localhost:5213`
- Backend: `http://localhost:3001`
- API prefix: `/api`
- Health endpoint: `GET /api/health`

## Запуск

```bash
npm install
npm run dev
```

## Почему так

- Быстрый запуск и развитие MVP
- Единый репозиторий для фронта и бэка
- Общие типы в `packages/shared`
- Простая эволюция в микросервисы, если потребуется позже


