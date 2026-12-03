# SelfComfy Platform

A full-stack web application organized as a separate frontend and backend. This repository is being developed with a React + TypeScript client and a Node.js + Express + TypeScript API.

> **Project status:** Active development. The repository structure and setup instructions are documented here; features and deployment status should be verified against the current source before being treated as production-ready.

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI / data | Tailwind CSS, Redux Toolkit, TanStack Query, Axios |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB with Mongoose |
| Realtime | Socket.IO |
| Security utilities | Helmet, bcryptjs, JSON Web Tokens |

## Repository structure

```text
selfcomfy-platform/
├── backend/
│   ├── src/              # API source code
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/              # React application
│   ├── public/
│   └── package.json
├── .env.example
├── .gitignore
└── render.yaml
```

## Prerequisites

- Node.js (use a current LTS release)
- npm
- MongoDB instance (local or hosted)

## Local setup

### 1. Clone the repository

```bash
git clone https://github.com/DevaDileep/selfcomfy-platform.git
cd selfcomfy-platform
```

### 2. Configure backend environment

```bash
cp .env.example backend/.env
```

Edit `backend/.env` and provide your own MongoDB connection string and a long, random JWT secret. Never commit `.env` files or paste credentials into issues, screenshots, or documentation.

### 3. Install and run the backend

```bash
cd backend
npm install
npm run build
npm start
```

The backend build compiles TypeScript from `src/` into `dist/`. The configured default port is `5000`; check the server source and environment configuration if your local setup differs.

### 4. Install and run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

**Backend** (run inside `backend/`):

- `npm run build` — compile TypeScript.
- `npm start` — run the compiled server from `dist/server.js`.

**Frontend** (run inside `frontend/`):

- `npm run dev` — start the Vite development server.
- `npm run build` — type-check and build the frontend.
- `npm run lint` — run ESLint.
- `npm run preview` — preview the production build locally.

## Configuration

The backend expects these environment variables:

| Variable | Purpose |
|---|---|
| `PORT` | API port (defaults to `5000` in the deployment configuration) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JSON Web Tokens |
| `JWT_EXPIRES_IN` | Token lifetime (defaults to `1d`) |
| `CLIENT_ORIGIN` | Comma-separated frontend origins allowed by Express and Socket.IO CORS |

Use `.env.example` as a template. Keep real values only in your local environment or deployment provider's secret settings.

## Engineering notes

- Keep frontend and backend dependencies installed in their respective directories.
- Do not commit `.env`, `node_modules/`, build output, or local logs.
- Before deploying, run the frontend build and backend TypeScript build.
- Add tests for API routes, authentication, validation, and important UI flows as the project matures.
- Document implemented features and screenshots here as they become available.

## Deployment

A Render service configuration is included in `render.yaml`. Configure the required environment variables in the hosting dashboard before deploying. Review the service root directory and build/start commands whenever the backend scripts change.

## Contributing

1. Create a branch for your change.
2. Keep changes focused and describe the reason in the commit message.
3. Run the relevant build and lint commands.
4. Open a pull request with a summary and test evidence.

## License

No license is currently specified. All rights are reserved unless a license is added to this repository.
