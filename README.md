# Blog Platform

A TypeScript-first full-stack blog foundation. The repository is an npm workspace so the frontend, API, and shared contracts can evolve together.

## Recommended stack

- **Web:** React, Vite, TypeScript
- **API:** GraphQL Yoga, with GraphQL Code Generator as the schema grows
- **Database:** PostgreSQL with Drizzle ORM and Drizzle Kit migrations
- **Validation:** Zod at input boundaries
- **Authentication:** Better Auth or Auth.js, depending on the identity provider
- **Testing:** Vitest for units, Playwright for browser workflows
- **Quality:** Oxlint, Prettier, strict TypeScript, and CI on every pull request
- **Operations:** Docker Compose locally, GitHub Actions, and managed PostgreSQL in production
- **Observability:** OpenTelemetry plus Sentry for errors

## Structure

```text
apps/
  web/                 React + Vite application
  api/                 GraphQL Yoga server
packages/
  graphql/             Shared GraphQL documents and public types
  db/                  Drizzle schema and migrations (next)
  config/              Shared TypeScript, lint, and formatting config (next)
```

## Commands

```bash
npm install
npm run dev:web       # http://localhost:5173
npm run dev:api       # http://localhost:4000/graphql
npm run typecheck
npm run build
```

The API currently exposes a `health` query as the first end-to-end contract. Add the domain schema under `apps/api/src/schema` and generate client types into `packages/graphql` once the post model is defined.

## Suggested build order

1. Add Drizzle schema for users, posts, tags, and post revisions.
2. Add GraphQL Code Generator and enforce generated types in resolvers and the web client.
3. Add authentication and role-based author/editor permissions.
4. Add draft, preview, publishing, search, and image storage workflows.
5. Add unit, API, and Playwright tests before production deployment.
