'use server';

import sql from "./db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import z from "zod";

const AddFormSchema = z.object({
    timeline_id: z.uuid("Please make a selection."),
    date: z.string(),
    title: z.string()
        .min(3, "Must be 3 or more characters.")
        .max(70, "Must be 70 or fewer characters."),
    body: z.string()
        .max(280, "280 character limit exceeded.")
        .optional(),
    link: z.string()
        .optional(),
});
export type AddFormState = {
    data: {
        timeline_id?: string;
        date?: string;
        title?: string;
        body?: string;
        link?: string;
    };
    errors?: {
        timeline_id?: string[];
        date?: string[];
        title?: string[];
        body?: string[];
        link?: string[];
    };
};

export async function createPost(prevState: AddFormState, formData: FormData) {
    const data = {
        timeline_id: String(formData.get('timeline_id') ?? ''),
        date: String(formData.get('date') ?? ''),
        title: String(formData.get('title') ?? ''),
        body: String(formData.get('body') ?? ''),
        link: String(formData.get('link') ?? ''),
    };

    //validate with zod
    const validatedFields = AddFormSchema.safeParse({
        timeline_id: formData.get('timeline_id'),
        date: formData.get('date'),
        title: formData.get('title'),
        body: formData.get('body'),
        link: formData.get('link'),
    });

    //return early if unsuccessful, else proceed
    if (!validatedFields.success) {
        // console.log('Input(s) invalid: Failed to Create Post.');
        return {
            data: data,
            errors: z.flattenError(validatedFields.error).fieldErrors
        };
    }

    //prepare and insert data
    const { timeline_id, date, title, body, link } = validatedFields.data;
    try {
        await sql`
            INSERT INTO posts (timeline_id, date, title, body, link)
            VALUES (${timeline_id}, ${date}, ${title}, ${body ?? null}, ${link ?? null})
        `;
    }
    catch (error) {
        console.error(error);
        console.error('Database error: Failed to Create Post');
        return { data: data };
    }

    revalidatePath('/timeline/[id]', 'page');
    return { data: data };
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