import { defineConfig } from "prisma/config";

import { getDatabaseUrl, loadProjectEnv } from './src/config/env';

loadProjectEnv();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: getDatabaseUrl({ allowFallback: true }),
  },
});
