# Install

## Run the reference compiler

Requirements: Node 22.13 or newer.

```bash
npm install
npm run authority:query -- "Why keep the invoice ledger idempotency check?"
npm run test:authority
```

## Run the public workbench locally

```bash
npm run dev
```

The CLI and website both use the synthetic in-memory Atlas history. They do not require PostgreSQL.

## Start the optional database schema

`migrations/001_memory_authority.sql` is a PostgreSQL + pgvector schema for a persistent adapter. The included Docker service starts a local database so the schema can be inspected or used while implementing that adapter:

```bash
docker compose up -d
```

The public repository does not include the private production ingestion and PostgreSQL adapter. Do not read “Docker is running” as “the CLI is using PostgreSQL.”

## Key handling

`authority/atlas.ts` contains a static key for synthetic public data. In a deployment:

- load a 32-byte root key from a secret manager;
- separate keys by environment;
- version key derivation and rotation;
- never expose snapshot or write capability to an ordinary model client;
- bind the client identity at the process or gateway rather than accepting a model-supplied privileged identity.
