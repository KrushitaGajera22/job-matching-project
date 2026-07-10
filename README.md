# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

# job-matching-project

# AI Job Portal - Frontend

A modern AI-powered recruitment platform frontend built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **React Query**.

The application provides dedicated portals for **Candidates**, **Recruiters**, and **Administrators**, enabling AI-driven job matching, resume management, and recruitment workflows.

---

## 🚀 Features

### Authentication

- Login
- Candidate Registration
- Forgot Password
- Reset Password
- Change Password
- Role-based Authentication

### Candidate

- Dashboard
- Profile Management
- Resume Upload
- Skills Management
- Job Search
- View AI Matched Jobs

### Recruiter

- Dashboard
- Profile Management
- Create Jobs
- Update Jobs
- Delete Jobs
- Publish/Draft Jobs
- Manage Job Skills
- View AI Matched Candidates

### Admin

- Dashboard
- Recruiter Management
- Candidate Management
- Skills Management
- Activate/Deactivate Records
- Platform Statistics

---

## 🛠 Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack React Query
- React Hook Form
- Zod
- Axios
- Lucide React

---

## 📁 Project Structure

```
src/
│
├── components/
├── pages/
├── hooks/
├── services/
├── context/
├── routes/
├── layouts/
├── validations/
├── types/
├── utils/
├── lib/
└── assets/
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone <repository-url>
```

Navigate to the project

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

or

```bash
yarn
```

---

## ▶️ Run Development Server

```bash
npm run dev
```

---

## 🏗 Build

```bash
npm run build
```

---

## 👀 Preview Production Build

```bash
npm run preview
```

---

## 🔧 Environment Variables

Create a `.env` file in the project root.

Example:

```env
VITE_API_URL=http://localhost:3000/api
```

---

## 📷 Main Modules

- Authentication
- Candidate Portal
- Recruiter Portal
- Admin Panel
- Skills Management
- Resume Management
- AI Job Matching
- Job Management

---

## 📄 License

This project is intended for educational and development purposes.

---

## 👩‍💻 Author

**Krushita Gajera**

Software Development Engineer
