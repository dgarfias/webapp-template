import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { users } from '$lib/server/schema';
import { verifyPassword, signToken } from '$lib/server/auth';
import { eq } from 'drizzle-orm';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const email = data.get('email') as string;
		const password = data.get('password') as string;

		if (!email || !password) {
			return fail(400, { missing: true });
		}

		try {
			const userResult = await db.select().from(users).where(eq(users.email, email)).limit(1);
			const user = userResult[0];

			if (!user) {
				return fail(400, { invalid: true });
			}

			const valid = await verifyPassword(password, user.passwordHash);
			if (!valid) {
				return fail(400, { invalid: true });
			}

			const token = signToken({
				id: user.id,
				email: user.email,
				name: user.name
			});

			cookies.set('session', token, {
				path: '/',
				httpOnly: true,
				sameSite: 'strict',
				secure: process.env.NODE_ENV === 'production',
				maxAge: 60 * 60 * 24 // 1 day
			});

		} catch (e) {
			console.error(e);
			return fail(500, { error: 'Database error' });
		}

		throw redirect(303, '/');
	}
};

