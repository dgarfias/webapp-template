import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { env } from '$env/dynamic/private';
import * as schema from './schema';

const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = env;

if (!DB_HOST || !DB_USER || !DB_PASSWORD || !DB_NAME) {
	throw new Error('Missing database environment variables (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)');
}

const client = postgres({
	host: DB_HOST,
	port: Number(DB_PORT || 5432),
	username: DB_USER,
	password: DB_PASSWORD,
	database: DB_NAME
});

export const db = drizzle(client, { schema });
