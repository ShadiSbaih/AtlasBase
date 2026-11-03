# AtlasBase

<div align="center">

**High-Performance Developer Cloud for PostgreSQL.**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11-ea2849.svg)](https://nestjs.com/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0.45-C5F74F.svg)](https://orm.drizzle.team/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon_Serverless-4169E1.svg)](https://neon.tech/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Apache_2.0-green.svg)](LICENSE)

*Production Postgres, Instant APIs & Realtime Streams without the boilerplate. Deploy dedicated serverless PostgreSQL clusters with automated schema-to-REST generation, sub-millisecond WebSocket channels, turnkey access control, and object storage — unified in a modern developer workspace.*

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone and Install](#1-clone-and-install)
  - [2. Environment Configuration](#2-environment-configuration)
  - [3. Database Setup](#3-database-setup)
  - [4. Build Shared Packages](#4-build-shared-packages)
  - [5. Run the Application](#5-run-the-application)
- [JavaScript SDK (`atlasbase-js`)](#javascript-sdk-atlasbase-js)
- [Available Scripts](#available-scripts)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**AtlasBase** provides developers with a full-stack platform inspired by modern cloud database architectures. Instead of cobbling together multiple discrete services, AtlasBase unifies your relational database, real-time data layer, user management, file storage, and client libraries into an integrated, self-hostable workspace.

---

## Key Features

### 🗄️ Postgres Database & Schema Management
- **Visual Table Editor**: Create, alter, and manage database tables and column types (`uuid`, `text`, `integer`, `boolean`, `timestamp`, `jsonb`, etc.) without writing manual DDL.
- **Drizzle ORM Integration**: Schema definitions are type-checked and easily migrated using Drizzle Kit.
- **Neon Serverless**: Native compatibility with connection-pooled serverless PostgreSQL.

### ⚡ Interactive SQL Workbench
- **Monaco Editor Integration**: Embedded VS Code-like query editor with syntax highlighting and auto-completion.
- **Query Execution & History**: Execute arbitrary SQL statements with instantaneous tabular results and persistent query history.

### 📡 Realtime Subscriptions
- **WebSocket Streaming**: Built-in Socket.io gateway broadcasting database mutations (`INSERT`, `UPDATE`, `DELETE`) with table-scoped room isolation.
- **Low-Latency Updates**: Subscribe to table updates directly from client applications using the SDK.

### 🔐 Authentication & Access Control
- **Dashboard & Organization Auth**: JWT access/refresh token rotation, member invitations with expiring email links, and role-based access control (`admin`, `developer`).
- **Project-Level Auth**: End-user registration, email/password login, magic links, and OAuth (Google, GitHub) for consumer apps.
- **API Keys**: Scoped project API keys (`anon` public keys and `service_role` admin keys) signed via JWT.

### 📁 Object Storage
- **Bucket Management**: Create public or private storage buckets directly from the dashboard.
- **Secure File Handling**: Upload, organize, and serve media with integrated UploadThing support and client-side presigned uploads.

### 🚀 Instant Data APIs & Documentation
- **Automatic REST Endpoints**: Instant CRUD endpoints for every table with advanced query capabilities (filtering with `eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `like`, `ilike`, sorting, and pagination).
- **Interactive In-Dashboard API Docs**: Automatically generated endpoint documentation, query parameter guides, and copyable code snippets for every project table.

### 📦 Fully-Typed JavaScript/TypeScript SDK
- **Isomorphic Client**: Bundled for Node.js (CommonJS) and browser/edge environments (ES Modules) via `tsdown` and Rolldown.
- **Fluent Query Builder**: Chainable, type-safe API for querying tables, subscribing to events, authenticating users, and managing files.

---

## System Architecture

```mermaid
flowchart TB
    subgraph Client["Client Tier"]
        Browser["Next.js Web Dashboard\n(apps/web :3001)"]
        ConsumerApp["Consumer Web / Mobile App\n(atlasbase-js)"]
    end

    subgraph Gateway["API & Realtime Tier (apps/api :3000)"]
        REST["REST API Controllers\n(Projects, Tables, Auth, Storage, SQL)"]
        WS["Socket.io Gateway\n(/realtime namespace)"]
        Guards["Auth & API Key Guards\n(JWT, Anon & Service Role)"]
    end

    subgraph Shared["Monorepo Shared Packages"]
        Types["@atlasbase/types\n(Data Models & DTOs)"]
        Constants["@atlasbase/constants\n(Roles, Events, Operators)"]
    end

    subgraph Services["Infrastructure & External Services"]
        DB[("PostgreSQL\n(Neon Serverless / Drizzle)")]
        Resend["Resend\n(Transactional Email)"]
        UploadThing["UploadThing\n(Object Storage)"]
    end

    Browser -->|HTTP / Cookies| REST
    ConsumerApp -->|HTTP / API Key| REST
    ConsumerApp -->|WebSockets| WS

    REST --> Guards
    WS --> Guards

    REST --> DB
    REST --> Resend
    REST --> UploadThing

    REST -.-> Types
    Browser -.-> Types
    ConsumerApp -.-> Types
    REST -.-> Constants
    Browser -.-> Constants
```

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend App** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack), [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Monaco Editor](https://microsoft.github.io/monaco-editor/) |
| **Backend API** | [NestJS 11](https://nestjs.com/), [Express](https://expressjs.com/), [Socket.io](https://socket.io/) (WebSockets), [Passport / JWT](http://www.passportjs.org/) |
| **Database & ORM** | [Neon Serverless PostgreSQL](https://neon.tech/), [Drizzle ORM](https://orm.drizzle.team/), [Drizzle Kit](https://orm.drizzle.team/kit-docs/overview) |
| **Storage & Email** | [UploadThing](https://uploadthing.com/), [Resend](https://resend.com/) |
| **SDK & Tooling** | [pnpm](https://pnpm.io/) Workspaces, [tsdown](https://tsdown.dev/) (Rolldown bundler), [TypeScript 5.x](https://www.typescriptlang.org/) |

---

## Repository Structure

```
AtlasBase/
├── apps/
│   ├── api/                     # NestJS backend application (REST + WebSockets)
│   │   ├── src/
│   │   │   ├── auth/            # Dashboard authentication & JWT strategies
│   │   │   ├── orgs/            # Organization management
│   │   │   ├── projects/        # Project tenancy & API key generation
│   │   │   ├── project-api/     # Auto-generated table data REST APIs
│   │   │   ├── project-auth/    # End-user authentication (magic link, email/pass)
│   │   │   ├── realtime/        # Socket.io gateway & event broadcasting
│   │   │   ├── sql-editor/      # SQL query runner & execution history
│   │   │   ├── storage/         # Bucket & file upload controllers
│   │   │   └── table-editor/    # Visual table schema management & DDL
│   │   └── package.json
│   └── web/                     # Next.js 16 frontend dashboard
│       ├── src/
│       │   ├── app/             # App Router pages & server layouts
│       │   ├── components/      # UI component library (Radix + Tailwind)
│       │   └── features/        # Feature modules (sql-editor, table-editor, etc.)
│       └── package.json
├── packages/
│   ├── atlasbase-js/            # Official isomorphic TypeScript/JavaScript client SDK
│   │   ├── src/                 # Client, DB query builder, Auth, Realtime, Storage
│   │   ├── demo/                # Live interactive SDK testbed
│   │   └── package.json
│   ├── constants/               # Shared constants (roles, cookie keys, event names)
│   └── types/                   # Shared TypeScript interfaces & DTO schemas
├── .env.example                 # Environment configuration template
├── pnpm-workspace.yaml          # pnpm workspace definition
├── package.json                 # Monorepo root scripts
└── README.md                    # Project documentation
```

---

## Prerequisites

Before running the application locally, ensure you have the following installed:

- **Node.js**: `v20.x` or `v22.x` (LTS recommended)
- **pnpm**: `v9.x` or `v10.x` (`npm install -g pnpm`)
- **PostgreSQL Database**: A Postgres connection string (such as [Neon Serverless](https://neon.tech/) or a local Postgres instance).
- Optional service credentials for full feature coverage:
  - [Resend](https://resend.com/) for email invitations & magic links
  - [UploadThing](https://uploadthing.com/) for object storage uploads

---

## Getting Started

### 1. Clone and Install

```bash
git clone https://github.com/your-org/AtlasBase.git
cd AtlasBase
pnpm install
```

### 2. Environment Configuration

Copy the `.env.example` file to `.env` in the root directory:

```bash
cp .env.example .env
```

Configure the environment variables in `.env`:

```env
# General
NODE_ENV=development
PORT=3000

# Service URLs
API_URL=http://localhost:3000/api
WEB_URL=http://localhost:3001
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_WEB_URL=http://localhost:3001

# Database
DATABASE_URL=postgresql://user:password@host:5432/neondb?sslmode=require

# Authentication Secrets
JWT_ACCESS_SECRET=your-access-token-secret-at-least-32-chars
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your-refresh-token-secret-at-least-32-chars
JWT_REFRESH_EXPIRES_IN=7d
PROJECT_JWT_SECRET=your-project-jwt-secret-at-least-32-chars
INVITE_SECRET=your-invite-secret-at-least-32-chars

# Third-party Integrations (Optional for local testing)
RESEND_API_KEY=re_your_resend_api_key
UPLOADTHING_TOKEN=your_uploadthing_token
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GITHUB_CALLBACK_URL=http://localhost:3000/api/auth/github/callback
```

### 3. Database Setup

Push the Drizzle schema to your PostgreSQL database:

```bash
pnpm --filter api run db:push
```

To visually inspect your database at any time using Drizzle Studio:

```bash
pnpm --filter api run db:studio
```

### 4. Build Shared Packages

Compile the internal packages needed across the monorepo:

```bash
# Build shared constants
pnpm run build:packages

# Build the client SDK
pnpm --filter atlasbase-js run build
```

### 5. Run the Application

Start both the backend API and frontend dashboard concurrently:

```bash
pnpm run dev
```

Alternatively, run each service in separate terminal windows:

```bash
# Start API (http://localhost:3000)
pnpm run dev:api

# Start Web Dashboard (http://localhost:3001)
pnpm run dev:web
```

Once running:
- Open your browser to **`http://localhost:3001`** to access the AtlasBase Dashboard.
- The API server will be reachable at **`http://localhost:3000/api`**.

---

## JavaScript SDK (`atlasbase-js`)

AtlasBase includes an official client library to interact with your projects programmatically.

### Installation

```bash
# In your application directory
pnpm add atlasbase-js
# or
npm install atlasbase-js
```

### Initialization

```typescript
import { createClient } from 'atlasbase-js';

const atlasbase = createClient('http://localhost:3000/api', 'YOUR_PROJECT_API_KEY');
```

### Database Queries

```typescript
// Query records with chaining, ordering, and pagination
const { data, error } = await atlasbase
  .from('products')
  .select('*')
  .order('created_at', 'desc')
  .limit(10);

// Insert record
const { data: newProduct, error: insertError } = await atlasbase
  .from('products')
  .insert({ name: 'Mechanical Keyboard', price: 129 });
```

### Realtime Subscriptions

```typescript
// Subscribe to live database updates on a table
const unsubscribe = atlasbase.realtime.subscribe('products', (event) => {
  console.log(`Received ${event.type} event:`, event.record);
});

// Unsubscribe when done
unsubscribe();
```

### Authentication & Storage

```typescript
// Register an end-user
const { data: user, error: authError } = await atlasbase.auth.signUp({
  email: 'user@example.com',
  password: 'secure-password',
});

// List bucket contents
const { data: files, error: storageError } = await atlasbase.storage
  .from('avatars')
  .list();
```

---

## Available Scripts

The following commands can be executed from the root of the workspace:

| Command | Description |
|---|---|
| `pnpm install` | Install all dependencies across all apps and packages |
| `pnpm run dev` | Start both API (`:3000`) and Web (`:3001`) in development mode |
| `pnpm run dev:api` | Build shared packages and start the NestJS API with hot reload |
| `pnpm run dev:web` | Start the Next.js development server with Turbopack |
| `pnpm run build:packages` | Build internal shared packages (`@atlasbase/constants`) |
| `pnpm --filter api run build` | Build the NestJS backend for production |
| `pnpm --filter web run build` | Build the Next.js frontend application for production |
| `pnpm --filter atlasbase-js run build` | Bundle the JavaScript/TypeScript SDK for ESM and CJS |
| `pnpm --filter api run db:push` | Push schema changes directly to PostgreSQL |
| `pnpm --filter api run db:generate` | Generate Drizzle migration files |
| `pnpm --filter api run db:migrate` | Apply pending database migrations |
| `pnpm --filter api run db:studio` | Open Drizzle Studio database viewer in browser |

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'feat: add amazing feature'`).
4. Push to your branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

Ensure all TypeScript types check cleanly and builds succeed before submitting PRs:
```bash
pnpm --filter api run build
pnpm --filter web run build
pnpm --filter atlasbase-js run build
```

---

## License

This project is licensed under the **Apache-2.0 License**. See the [LICENSE](LICENSE) file for more details.
