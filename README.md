# 🏸 SânNow

**SânNow** is an online booking platform for sports courts (badminton, tennis, football, gym, etc.), built with **Next.js 15 (App Router)**, **TypeScript**, and **TailwindCSS**.

---

## 🚀 Tech Stack

- [Next.js 15](https://nextjs.org/) – React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) – Static typing
- [TailwindCSS](https://tailwindcss.com/) – Utility-first CSS
- [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/) – Code style & linting

---

## 📂 Project Structure

```sh
project-root/
├─ app/ # App Router pages & layouts
│ ├─ favicon.ico # Special file served automatically
│ ├─ layout.tsx
│ └─ page.tsx
├─ components/ # Reusable UI components
├─ lib/ # Utilities, API clients
├─ styles/ # Global styles
├─ public/ # Static assets (images, fonts, etc.)
├─ .eslintrc.json
├─ tailwind.config.ts
├─ tsconfig.json
├─ package.json
└─ README.md
```

---

## ⚡️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-org/sannow.git
cd sannow
```

### 2. Install dependencies

```sh
npm install
# or
yarn install
```

### 3. Run in development

```sh
npm run dev
# default: http://localhost:3000
```

### 4. Build & run in production

```sh
npm run build
npm run start
```

### 🛠 Code Quality

```sh
npm run lint     # Run ESLint
npm run format   # Run Prettier
```
