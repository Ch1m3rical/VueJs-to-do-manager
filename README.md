# Code2Work – To‑Do Manager (Vue 3 + TypeScript)

A lightweight, typed, and modular to‑do manager built with **Vue 3 + TypeScript**. It lets you create tasks, update their status (to‑do, in‑progress, done), edit titles, delete tasks, and filter by status. Data is stored in `localStorage` so it persists across refreshes. The app is fully client‑side and requires no network access after installation.

## Tech stack

- Vue 3 + Vite
- TypeScript
- ESLint + Prettier
- Vitest (optional bonus tests)

## Getting started

```bash
# 1) Install dependencies
npm install

# 2) Start dev server
npm run dev   # or: npm run start

# 3) Run unit tests (Vitest)
npm run test

# 4) Build for production
npm run build && npm run preview
```

> The repository should include the generated `package-lock.json`. It will be created by `npm install`.

## Features

- Create tasks with validation (title required)
- Delete tasks
- Status changes (to‑do / in‑progress / done)
- Persistent storage via `localStorage`
- Accessible UI (labels, `aria-*`, live regions)
- Animated task list with smooth add/remove transitions
- Header & Footer present on all pages
- Bonus: inline title editing and status filtering

## Project structure

```
src/
  assets/favicon.svg
  components/
    FooterBar.vue
    HeaderBar.vue
    StatusFilter.vue
    TaskForm.vue
    TaskList.vue
  composables/useTasks.ts
  utils/id.ts
  types.ts
  App.vue
  main.ts
styles.css
```

## Author

- Wiktor <https://github.com/Ch1m3rical>
