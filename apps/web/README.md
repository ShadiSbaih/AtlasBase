# AtlasBase Studio (`apps/web`)

The Next.js 16 web application and developer studio for **AtlasBase**.

---

## Features

- **Project Dashboard**: Multi-tenant organization switching, project creation, and team member management.
- **Visual Table Editor**: Direct table spreadsheet-like viewer, schema inspector, column type creator, and record manager.
- **SQL Workbench**: Embedded Monaco editor with syntax highlighting, instant query execution, and query execution history.
- **Auth Studio**: Project user management, authentication provider configuration (Google, GitHub, email/password), and URL redirect configuration.
- **Object Storage**: Bucket explorer, file upload and management, and public asset URL generation.
- **Realtime Inspector**: Live WebSocket room subscription monitor and event broadcast listener.
- **Interactive API Documentation**: Live endpoint testing, dynamic query parameters, and instant code generation for `@atlasbase/sdk`.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Server Actions, Server Components)
- **Styling**: Tailwind CSS v4, Lucide React icons
- **Components**: Radix UI primitives & Shadcn UI design system
- **Forms & Validation**: React Hook Form with Zod schemas
- **Code Editor**: Monaco Editor (`@monaco-editor/react`)

---

## Getting Started

```bash
# Run local development server (from workspace root)
pnpm --filter @atlasbase/web dev

# Build for production
pnpm --filter @atlasbase/web build

# Start production server
pnpm --filter @atlasbase/web start
```

Studio defaults to running at `http://localhost:3001`.
