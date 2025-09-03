# bun-hono-drizzle-postgres

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.2.21. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

- Schema file written in typescript and a migration for drizzle is gonna read the schema and it's going to turn the schema into raw SQL. And then we'll have this SQL file that can create the table and all the columns in our database

bun init -y
Postgres
- write the compose file for postgres
- docker compose up -d
Drizzle with postgres
- bun add drizzle-orm pg dotenv
- bun add -D drizzle-kit tsx @types/pg
- bun add drizzle-seed
Process
- Install drizzle
- Setup .env
- Drizzle setup with postgresql (postgres in docker)
- Create schema
- Create drizzle.config.ts 
- bun run db:generate:migration
- bun run db:migrate
- Write the seed script
- Update the script in the package.json
- Write queries in the drizzle
- Write test for queries
- Setup test db
