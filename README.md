# Project100 Education · Frontend

A React application for exam preparation. Students can browse exams and previous-year papers, work through a practice session, and review their results.

![React](https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0891B2?style=flat-square&logo=tailwindcss&logoColor=white)

**Companion service:** [Project100 Education Backend](https://github.com/ajitjaat94/Project100-backend-education-software) (GitHub access required).

## Student workflow

1. Sign in or create an account.
2. Browse exam preparation material or previous-year question papers.
3. Open a practice session, answer the questions, and review the result.

## Local development

Use a current Node.js version supported by Vite and ESLint (Node.js 22.13+ within the 22.x line or Node.js 24) and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite. The backend supplies authentication and data; this repo is the frontend only.

### API configuration

The Axios client lives in `src/services/axiosInstance.js`. To develop against a local or staging backend, check its `baseURL` and set it to that instance’s `/api/v1` URL in your local checkout. Use the hostname and port your backend actually prints. See the backend README for its setup. Do not put secrets into frontend source or browser configuration.

## Main routes

| Area | Routes |
| --- | --- |
| Sign-in and account | `/login`, `/signup`, `/profile` |
| Browse material | `/exams`, `/pyq` |
| Practice and results | `/practice/:sessionId`, `/result` |

Route definitions live in `src/routes/AppRoutes.jsx`. The UI uses React Router and Tailwind CSS; API requests go through the Axios client.

## Checks

```bash
npm run lint
npm run build
npm run preview
```

When reporting an issue, include the steps, what you expected, and what happened. Use sample data; leave out credentials and student information.
