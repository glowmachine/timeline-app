'use server';

import sql from "./db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import z from "zod";

const NoteFormSchema = z.object({
    timeline: z.string(),
    date: z.string(),
    title: z.string()
        .min(5, "Title must be at least 3 characters.")
        .max(32, "Title must be at most 70 characters."),
    body: z.string()
        .max(100, "Description must be at most 280 characters.")
        .optional(),
    link: z.string()
        .optional(),
});

export async function createPost(formData: FormData) {
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    //validate inputs
    const validatedFields = NoteFormSchema.safeParse({
        timeline: formData.get('timeline'),
        date: formData.get('date'),
        title: formData.get('title'),
        body: formData.get('body'),
        link: formData.get('link'),
    });
    console.log(validatedFields.error);
    if (!validatedFields.success) {
        console.log('Input(s) invalid: Failed to Create Post.');
        return;
    }

    //prepare data
    const { timeline, date, title, body, link } = validatedFields.data;

    //insert data
    try {
        await sql`
        INSERT INTO posts (timeline_id, date, title, body, link)
        VALUES (${timeline}, ${date}, ${title}, ${body ?? null}, ${link ?? null})
    `;
    }
    catch (error) {
        console.error(error);
    }

    revalidatePath('/timeline/[id]', 'page');
}

export async function deletePost(postId: string) {
    try {
        await sql`
            DELETE FROM posts
            WHERE id = ${postId}
        `;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to delete post.');
    }
    revalidatePath('/timeline/[id]', 'page');
}

export async function deleteTimeline(timelineId: string) {
    try {
        await sql`
            DELETE FROM timelines
            WHERE id = ${timelineId}
        `;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to delete timeline.');
    }

    revalidatePath('/', 'page');
    redirect('/timeline');
}