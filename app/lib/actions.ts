'use server';

import { revalidatePath } from "next/cache";
import sql from "./db";
import { redirect } from "next/navigation";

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