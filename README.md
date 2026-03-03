# Student Management System

A simple frontend application built with React and Vite for managing student records.

## Features

- Add, edit and delete student entries
- Form validation with friendly error messages
- Dynamic rendering of student list
- Conditional display of form and table
- State managed with React hooks (`useState`)
- Tailwind CSS for utility-first styling
- Persistent data in `localStorage` via a custom hook

## Project structure

```bash
student-management/
├─ public/
│  └─ index.html
├─ src/
│  ├─ assets/
│  ├─ components/
│  │  ├─ hooks/useStudents.js
│  │  ├─ layout/ (Navbar, PageContainer)
│  │  ├─ students/ (StudentForm, StudentTable, StudentRow)
│  │  └─ ui/ (Button, Card, Input)
│  ├─ pages/StudentDashboard.jsx
│  ├─ utils/ (validation.js, storage.js)
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ tailwind.config.js
├─ postcss.config.js
├─ package.json
├─ vite.config.js
└─ eslint.config.js
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

   Navigate to `http://localhost:3000` to view the app.

3. Build for production:

   ```bash
   npm run build
   npm run preview
   ```

## Notes

- Tailwind CSS is configured via `tailwind.config.js` and PostCSS; styles are imported in `src/index.css`.
- Students are stored in browser `localStorage` so they persist across reloads.
- The custom hook `useStudents` abstracts storage logic.

Feel free to extend this example with routing, API integration, or state management libraries.
