import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { users } from '$lib/server/schema';
import { eq } from 'drizzle-orm';
import { hashPassword, verifyPassword } from '$lib/server/auth';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const userResult = await db.select().from(users).where(eq(users.id, locals.user!.id)).limit(1);
	return { profile: userResult[0] };
};

export const actions: Actions = {
	updateProfile: async ({ request, locals }) => {
		const data = await request.formData();
		const name = data.get('name') as string;

		try {
			await db.update(users)
				.set({ name, updatedAt: new Date() })
				.where(eq(users.id, locals.user!.id));
		} catch (e) {
			return fail(500, { error: 'Update failed' });
		}

		return { success: true };
	},
	changePassword: async ({ request, locals }) => {
		const data = await request.formData();
		const currentPassword = data.get('currentPassword') as string;
		const newPassword = data.get('newPassword') as string;

		if (!currentPassword || !newPassword) {
			return fail(400, { passwordError: 'Missing fields' });
		}

		const userResult = await db.select().from(users).where(eq(users.id, locals.user!.id)).limit(1);
		const user = userResult[0];

		if (!user) return fail(400, { error: 'User not found' });

		const valid = await verifyPassword(currentPassword, user.passwordHash);
		if (!valid) return fail(400, { passwordError: 'Current password incorrect' });

		const newHash = await hashPassword(newPassword);
		await db.update(users)
			.set({ passwordHash: newHash, updatedAt: new Date() })
			.where(eq(users.id, locals.user!.id));

		return { passwordSuccess: true };
	}
};

