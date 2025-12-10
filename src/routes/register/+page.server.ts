import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { users } from '$lib/server/schema';
import { hashPassword } from '$lib/server/auth';
import { eq } from 'drizzle-orm';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const email = data.get('email') as string;
		const password = data.get('password') as string;
		const name = data.get('name') as string;

		if (!email || !password) {
			return fail(400, { missing: true });
		}

		try {
			const existingUser = await db.select().from(users).where(eq(users.email, email));
			if (existingUser.length > 0) {
				return fail(400, { userExists: true });
			}

			const hashedPassword = await hashPassword(password);
			await db.insert(users).values({
				email,
				passwordHash: hashedPassword,
				name
			});
		} catch (e) {
			console.error(e);
			return fail(500, { error: 'Database error' });
		}

		throw redirect(303, '/login');
	}
};

