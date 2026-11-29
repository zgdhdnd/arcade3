import type { Handle } from '@sveltejs/kit/hooks';
import { api, clearSession, SESSION_COOKIE } from '#lib/server/api.js';
import type { User } from '#lib/battleship/types.js';

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get(SESSION_COOKIE) ?? null;
	event.locals.user = null;
	event.locals.token = null;

	if (token) {
		try {
			const { status, data } = await api<{ user: User }>('/api/auth/me', { token });
			if (status === 200) {
				event.locals.user = data.user;
				event.locals.token = token;
			} else if (status === 401) {
				clearSession(event.cookies);
			}
		} catch {
		}
	}

	return resolve(event);
};
