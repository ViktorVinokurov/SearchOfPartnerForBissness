# Search Partner For Business

Monorepo with frontend (`React + Vite`) and backend (`NestJS`).

## Project Structure

```text
apps/
  frontend/    # React app
  backend/     # NestJS API
packages/
  shared/      # shared types/constants
```

## Stack

- Frontend: React, TypeScript, Redux Toolkit, MUI, Vite
- Backend: NestJS, TypeScript
- Shared: local package `@search-partner/shared`

## Quick Start

```bash
npm install

# start frontend + backend together
npm run dev
```

## Scripts

- `npm run dev` - run frontend and backend in parallel
- `npm run dev:frontend` - run Vite app (`http://localhost:5213`)
- `npm run dev:backend` - run Nest API (`http://localhost:3001`)
- `npm run build` - build all workspaces
- `npm run lint` - lint all workspaces
- `npm run type-check` - type-check all workspaces

## API

- Base URL: `http://localhost:3001/api`
- Health check: `GET /api/health`


