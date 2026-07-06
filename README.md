# Educatio Frontend UI

A modern React + Vite frontend for an education and exam preparation platform. This project includes authentication, exam browsing, practice sessions, previous year questions, user profiles, and result visualization.

## ♾️Features

- User authentication: login and signup flows
- Exam preparation and search filters
- Practice session support with session-specific pages
- Previous Year Question (PYQ) paper browsing
- Result dashboard with statistics and summaries
- Profile page for user details and account management
- News page for announcements and updates
- Axios instance with token refresh support

## 🧱 Technology Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Router DOM 7
- Axios
- ESLint
- TypeScript type support

## 📁 Project Structure

- `src/`
  - `components/` — shared UI components and section-specific components
  - `context/` — authentication context provider
  - `hooks/` — custom React hooks like practice session state
  - `layouts/` — layout wrappers such as `MainLayout`
  - `pages/` — route pages for home, login, signup, exams, profile, result, news
  - `routes/` — application routing configuration
  - `services/` — Axios API client configuration
  - `styles/` — custom styles such as scrollbar utilities

## 🌐 App Routes

The application routes are defined in `src/routes/AppRoutes.jsx`:

- `/` — Home
- `/login` — Login
- `/signup` — Signup
- `/pyq` — PYQ Papers
- `/exams` — Exam Preparation
- `/practice/:sessionId` — Practice Session
- `/result` — Result Dashboard
- `/news` — News Page
- `/profile` — User Profile

## ⚙️ Setup

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview the production build

```bash
npm run preview
```

5. Lint source files

```bash
npm run lint
```

## 🔧 API Configuration

The frontend uses `src/services/axiosInstance.js` with a default API base URL configured for the backend:

```js
baseURL: "https://project100-backend-education-software.onrender.com/api/v1"
```

If you need to point to a different backend, update the `baseURL` in that file.

### Authentication behavior

- `accessToken` is read from `localStorage`
- Requests include `Authorization: Bearer <token>` when available
- If a `401 Unauthorized` response is received, the app attempts a refresh request
- If refresh fails, the app clears stored tokens and redirects to `/login`

## 🧪 Notes

- The app is currently configured as a private Vite project.
- TypeScript type definitions are included for React and React DOM.
- The frontend can be extended with environment variables and dynamic API endpoints if needed.

## 🤝 Contributing

Contributions are welcome. To contribute:

1. Fork the repository or create a branch
2. Make your changes
3. Run `npm run lint` and test locally
4. Create a pull request with a clear description

## 📄 License

This project is available under the MIT License.
