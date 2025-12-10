import { verifyToken } from '$lib/server/auth';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get('session');

	if (token) {
		const user = verifyToken(token);
		if (user) {
			// user comes from jwt payload, cast it to match our type
			event.locals.user = user as App.Locals['user'];
		} else {
			// Token verification failed
			event.locals.user = null;
		}
	} else {
		event.locals.user = null;
	}

	return resolve(event);
};

