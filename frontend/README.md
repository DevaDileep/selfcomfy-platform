# SelfComfy Platform — Frontend

This directory contains the React + TypeScript client built with Vite.

## Requirements

- Node.js (current LTS recommended)
- npm

## Setup

From this directory:

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Run TypeScript project builds and create the production bundle |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production bundle |

## Main dependencies

- React and React DOM
- TypeScript and Vite
- Redux Toolkit and React Redux
- TanStack Query
- Axios
- Tailwind CSS
- React Router
- Recharts
- Framer Motion

## Backend

The API is maintained in the sibling `backend/` directory. See the [root project README](../README.md) for environment setup and backend instructions.

## Development notes

- Keep reusable UI and data-access logic organized under `src/`.
- Run `npm run lint` and `npm run build` before submitting changes.
- Do not commit local environment files, dependencies, or build artifacts.
