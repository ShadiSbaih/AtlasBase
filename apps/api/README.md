# AtlasBase API Gateway (`apps/api`)

The core backend service powering **AtlasBase** — an enterprise-grade, developer-first Backend-as-a-Service (BaaS) built on PostgreSQL and NestJS.

---

## Architecture Overview

`apps/api` provides the foundational REST and WebSocket APIs for AtlasBase projects:
- **Project & Organization Management**: Multi-tenant organization scoping, role-based access control (`admin`, `developer`), and member invitations.
- **Dynamic Database Operations**: Schema introspection, automated DDL migrations, visual table queries, and raw SQL execution via connection pools.
- **Dynamic REST Endpoints**: Instant CRUD endpoints automatically generated for every user-defined table with filtering, ordering, and pagination.
- **Realtime Gateway**: Low-latency WebSocket streaming over Socket.io with table-scoped room broadcasting for `INSERT`, `UPDATE`, and `DELETE` mutations.
- **Project Authentication**: End-user JWT generation, credential management, magic link authentication, and scoped API keys (`anon` public and `service_role` admin).
- **Storage Management**: Bucket configuration, metadata persistence, and pre-signed upload coordination.

---

## Environment Configuration

Copy the sample environment file and configure your database and authentication secrets:

```bash
cp .env.example .env
```

Key variables required:
- `PORT`: Port for the API server (default: `3000`).
- `DATABASE_URL`: Connection string to the AtlasBase control-plane PostgreSQL instance.
- `JWT_SECRET`: Secret used for signing AtlasBase dashboard access and refresh tokens.
- `CORS_ORIGIN`: Allowed origins for dashboard requests (default: `http://localhost:3001`).

---

## Development

```bash
# Install dependencies (from workspace root)
pnpm install

# Start the API service in development watch mode
pnpm --filter @atlasbase/api run start:dev

# Build for production
pnpm --filter @atlasbase/api run build

# Start production build
pnpm --filter @atlasbase/api run start:prod
```

---

## Testing

```bash
# Run unit tests
pnpm --filter @atlasbase/api run test

# Run e2e tests
pnpm --filter @atlasbase/api run test:e2e

# Check test coverage
pnpm --filter @atlasbase/api run test:cov
```
