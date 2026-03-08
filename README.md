# Commodities Management System (CMS)

A premium Commodities Management System built with a modern tech stack. Features role-based access control, real-time dashboard insights, and a sleek dark/light mode interface.

## 🚀 Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Apollo Client, Lucide React
- **Backend**: NestJS, GraphQL, Prisma 6, JWT, Passport
- **Database**: SQLite

## 🔒 Authentication & Roles

The system uses RBAC (Role-Based Access Control) to gate features:

| Feature | Manager | Store Keeper |
|---------|---------|--------------|
| Login | ✅ | ✅ |
| Dashboard | ✅ | ❌ |
| View Products | ✅ | ✅ |
| Add/Edit Products | ✅ | ✅ |
| Delete Products | ✅ | ❌ |
| RBAC Menu | ✅ | ✅ |

### 🔑 Credentials

| Role | Email | Password |
|------|-------|----------|
| **Manager** | `manager@slooze.com` | `manager123` |
| **Store Keeper** | `keeper@slooze.com` | `keeper123` |

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v18 or later)
- npm

### 2. Backend Setup
```bash
cd backend
npm install
npx prisma generate
npm run start:dev
```
The backend will run on `http://localhost:3000/graphql`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:3001` (or next available port).

## ✨ Key Features

- **Dashboard**: Manager-only view with stock statistics and performance charts.
- **Product Inventory**: Searchable list of commodities with status indicators.
- **Management**: Full CRUD for products with role-based restriction on deletion.
- **Theming**: Dark mode support with persistence.
- **Secure Auth**: JWT stored in localStorage with automatic session management.

## 🎨 Design

The UI is built with a focus on "Visual Excellence":
- **Vibrant Indigo Accents**: For primary actions and brand identity.
- **Glassmorphism**: Subtle backdrop blurs in modals and dropdowns.
- **Dynamic Transitions**: Smooth color and layout shifts.
- **Dark Mode**: High-contrast, premium slate palette for low-light environments.

---

© 2026 Slooze. All Rights Reserved.
