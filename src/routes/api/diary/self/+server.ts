import { db } from '$lib/server/db';
import { diaryPost } from '$lib/server/db/schema';
import { eq, and } from 'drizzle-orm';
import { json } from '@sveltejs/kit';

export async function POST({ request, locals }) {
	const userId = locals.user.id;

	const { title, content, spo2, pulse, breathlessness, cough_mucus } = await request.json();

	let warning = 'Ingen advarsel';

	if (spo2 < 90 || breathlessness >= 4 || cough_mucus === 'forværret') {
		warning = 'Advarsel: Kontakt sundhedspersonale';
	}

	const newPosts = await db
		.insert(diaryPost)
		.values({
			user_id: userId,
			title,
			content,
			spo2,
			pulse,
			breathlessness,
			cough_mucus,
			warning
		})
		.returning();

	return json(newPosts[0], { status: 201 });
}

export async function GET({ locals }) {
	const userId = locals.user.id;

	const posts = await db
		.select()
		.from(diaryPost)
		.where(eq(diaryPost.user_id, userId));

	return json(posts);
}

export async function DELETE({ request, locals }) {
	const userId = locals.user.id;
	const { id } = await request.json();

	await db
		.delete(diaryPost)
		.where(and(eq(diaryPost.id, id), eq(diaryPost.user_id, userId)));

	return json({ success: true });
}