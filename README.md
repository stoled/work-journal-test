# Work Journal Service

Внутренний сервис для ведения ежедневного журнала работ на строительном объекте.

## Стек

- Frontend: React, TypeScript, Vite, FSD, Zustand, TanStack Query, Zod, Tailwind CSS, shadcn/ui.
- Backend: NestJS, Prisma ORM.
- Database: PostgreSQL.
- Infra: Docker Compose.

## Почему такой стек

- React + TypeScript дают быстрый UI с типобезопасностью.
- FSD помогает держать экран журнала разложенным по ответственности.
- Zustand подходит для локального UI-state диалогов и фильтров без лишней сложности.
- TanStack Query закрывает серверное состояние, кэш и инвалидирование CRUD-операций.
- NestJS и Prisma дают предсказуемый CRUD API и строгую модель данных.
- Docker Compose позволяет поднять весь сервис одной командой.

## Зачем нужен FSD в принципе

FSD (Feature-Sliced Design) нужен, когда frontend перестаёт быть набором случайных компонентов и начинает расти по сценариям, состоянию и бизнес-логике.

- помогает разделять код по смыслу, а не по типу файлов
- уменьшает связность между частями интерфейса
- упрощает поддержку и доработку отдельных фич без случайных побочных изменений
- делает структуру проекта понятнее для новых разработчиков

## Запуск через Docker Compose

1. Создайте `.env` в корне проекта.
2. Добавьте переменные окружения:

```env
PORT=3000
FRONTEND_PORT=4173
FRONTEND_URL=http://localhost:4173
POSTGRES_DB=work_journal
POSTGRES_USER=work_journal_user
POSTGRES_PASSWORD=work_journal_password
POSTGRES_PORT=5433
```

3. Запустите сервисы:

```bash
docker compose up --build
```

4. После старта сервисы будут доступны по адресам:

- Frontend: `http://localhost:4173`
- Backend: `http://localhost:3000`
- Healthcheck backend: `http://localhost:3000/health`

## Локальный запуск без Docker

1. Установите зависимости в корне workspace:

```bash
npm install
```

2. Поднимите PostgreSQL любым удобным способом и настройте `.env`.

Корневой `.env` нужен для backend и docker-compose. Актуальный пример лежит в `.env.example`.

3. Если frontend должен ходить не в `http://localhost:3000`, создайте `frontend/.env` на основе `frontend/.env.example`.

```env
VITE_API_URL=http://localhost:3000
```

4. Запустите backend:

```bash
npm run dev:backend
```

5. Запустите frontend:

```bash
npm run dev:frontend
```

## Полезные команды

```bash
npm run build
npm run test
npm run docker:up
npm run docker:down
npm run docker:logs
```