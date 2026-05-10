import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import bcrypt from 'bcryptjs';

export async function POST({ request }) {
	const body = await request.json();

	const hashedPassword = await bcrypt.hash(body.password, 10);

	await db.insert(user).values({
		username: body.username,
		password: hashedPassword
	});

	return new Response('User created', { status: 201 });
}