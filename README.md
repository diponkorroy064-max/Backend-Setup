# Backend Setup & Starter Template

A clean, scalable, and modular backend starter boilerplate built with modern **Node.js**, **Express 5**, **TypeScript**, **PostgreSQL**, **Prisma 7**, and **Zod**.

---

## 🛠 Tech Stack

- **Runtime & Framework:** Node.js, Express 5
- **Language:** TypeScript (ESM / NodeNext)
- **Database & ORM:** PostgreSQL, Prisma 7 (with `@prisma/adapter-pg` driver adapter)
- **Validation:** Zod
- **Security:** bcrypt (password hashing), cors, cookie-parser
- **Dev Runner:** tsx (hot reload)
- **Package Manager:** pnpm

---

## 📁 Project Structure

```text
├── prisma/                    # Prisma 7 schemas (multi-file) & migrations
│   ├── schema.prisma          # Generator & datasource config
│   ├── user.prisma            # User model
│   ├── enum.prisma            # Enums (Role, OrderStatus)
│   └── migrations/            # SQL migration history
├── prisma7.config.ts          # Prisma 7 configuration
├── src/
│   ├── app.ts                 # Express app & global middleware
│   ├── server.ts              # Server bootstrap & graceful shutdown
│   ├── config/                # Environment & Prisma configs
│   ├── middleware/            # Request validation & error handlers
│   ├── modules/               # Feature modules (auth, etc.)
│   │   └── auth/              # Routes, controllers, services, validation
│   ├── routes/                # Central router aggregation (/api/v1)
│   ├── types/                 # Shared TypeScript interfaces
│   └── utils/                 # ApiError, ApiResponse, catchAsync
├── .env.example               # Example environment variables
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- pnpm (v9+ / v12)
- PostgreSQL installed and running

### 2. Clone and Install Dependencies
```bash
git clone <repository-url>
cd backend-setup
pnpm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
PORT=5000
NODE_ENVIRONMENT=development
DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name?schema=public"
```

### 4. Database Setup & Migrations
Run Prisma migrations to create the database tables:
```bash
pnpm prisma migrate dev
```

Generate Prisma Client:
```bash
pnpm prisma generate
```

### 5. Run the Server
Start the development server with live reload:
```bash
pnpm dev
```
The server will run on `http://localhost:5000`.

---

## 📡 API Endpoints

### Health Check
- `GET /` — Check if the server is running

### Authentication (`/api/v1/auth`)
- `POST /api/v1/auth/register` — Register a new user
  - **Body:** `{ "name": "John Doe", "email": "john@example.com", "password": "password123" }`
- `POST /api/v1/auth/login` — Login user
  - **Body:** `{ "email": "john@example.com", "password": "password123" }`

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts development server with `tsx` watch mode |
| `pnpm prisma migrate dev` | Applies database migrations in development |
| `pnpm prisma studio` | Opens interactive Prisma database viewer |
| `pnpm prisma generate` | Regenerates Prisma Client |

---

## 📄 License
This project is licensed under the ISC License.
