import { env } from '$env/dynamic/private';
import jwt from 'jsonwebtoken';

export async function handle({ event, resolve }) {
    console.log(event.url.pathname);
	const token = event.cookies.get('session');

	if (['/', '/login', '/api/login'].includes(event.url.pathname)) {
		return await resolve(event);
	}

	if (token) {
		try {
			// Verify the token and extract user information
            const decoded = jwt.verify(token, env.JWT_SECRET);
            event.locals.user = decoded;
            return await resolve(event); // Proceed to route
		} catch (err) {
			console.error('Token verification failed:', err);
		}
	}

	// Reject the request if the token is not present or invalid
    return Response.redirect(new URL('/login', event.url), 303);
}