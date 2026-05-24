import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

import { config } from 'dotenv';

export function loadProjectEnv() {
  const envPathCandidates = [
    resolve(process.cwd(), '.env'),
    resolve(process.cwd(), '../.env'),
  ];

  const envPath = envPathCandidates.find((candidate) => existsSync(candidate));

  if (envPath) {
    config({ path: envPath });
  }
}

type GetDatabaseUrlOptions = {
  allowFallback?: boolean;
};

export function getFrontendOrigin() {
  return process.env.FRONTEND_URL ?? 'http://localhost:4173';
}

export function getDatabaseUrl(options: GetDatabaseUrlOptions = {}) {
  const existingUrl = process.env.DATABASE_URL;

  if (existingUrl) {
    return existingUrl;
  }

  const user = process.env.POSTGRES_USER;
  const password = process.env.POSTGRES_PASSWORD;
  const host = process.env.POSTGRES_HOST;
  const port = process.env.POSTGRES_PORT;
  const database = process.env.POSTGRES_DB;

  if (options.allowFallback) {
    return `postgresql://${user ?? 'postgres'}:${password ?? 'postgres'}@${host ?? 'localhost'}:${port ?? '5432'}/${database ?? 'postgres'}?schema=public`;
  }

  if (!user || !password || !host || !port || !database) {
    throw new Error(
      'Database environment is incomplete. Expected POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_HOST, POSTGRES_PORT and POSTGRES_DB.',
    );
  }

  return `postgresql://${user}:${password}@${host}:${port}/${database}?schema=public`;
}
