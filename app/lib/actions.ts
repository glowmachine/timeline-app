'use server';

import sql from "./db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import z from "zod";
import { users } from "./placeholder-data";
import { TransactionSql } from "postgres";

const PLACEHOLDER_USER_ID = users[0].id;

const AddFormSchema = z.object({
    timeline: z.never().optional(), //for refine's error path
    timelineMode: z.enum(['select', 'create']),
    timelineId: z.string(),
    timelineName: z.string(),
    date: z.string(),
    title: z.string()
        .min(3, "Must be 3 or more characters.")
        .max(70, "Must be 70 or fewer characters."),
    body: z.string()
        .max(280, "280 character limit exceeded.")
        .optional(),
    link: z.string()
        .optional(),
}).superRefine((data, ctx) => {
    //timeline name and id validation depends on timelineMode
    function addTimelineIssue(message: string) {
        return ctx.addIssue({
            message: message,
            code: 'custom',
            path: ['timeline'],
        });
    }

    if (data.timelineMode === 'select') {
        if (data.timelineId === '') {
            addTimelineIssue('Please select a timeline.');
        }
    }
    else if (data.timelineMode === 'create') {
        if (data.timelineName.length < 3) {
            addTimelineIssue('Timeline title must be 3 or more characters.');
        } else if (data.timelineName.length > 70) {
            addTimelineIssue('Timeline title must be 70 or fewer characters.');
        }
    }
});
export type AddFormState = {
    data: {
        timelineMode?: string;
        timelineId?: string;
        timelineName?: string;
        date?: string;
        title?: string;
        body?: string;
        link?: string;
    };
    errors?: {
        timeline?: string[];
        date?: string[];
        title?: string[];
        body?: string[];
        link?: string[];
    };
};

export async function addFormHandler(prevState: AddFormState, formData: FormData) {
    const data = {
        timelineMode: String(formData.get('timeline_mode') ?? ''),
        timelineId: String(formData.get('timelineId') ?? '').trim(),
        timelineName: String(formData.get('timelineName') ?? '').trim(),
        date: String(formData.get('date') ?? ''),
        title: String(formData.get('title') ?? '').trim(),
        body: String(formData.get('body') ?? '').trim(),
        link: String(formData.get('link') ?? '').trim(),
    };

    //validate with zod and return early if unsuccessful
    const validatedFields = AddFormSchema.safeParse(data);
    if (!validatedFields.success) {
        // console.log('Input(s) invalid: Failed to Create Post.');
        return {
            data: data,
            errors: z.flattenError(validatedFields.error).fieldErrors
        };
    }

    //prepare data
    const {
        timelineMode,
        timelineId, timelineName,
        date,
        title,
        body,
        link
    } = validatedFields.data;

    //insert data
    if (timelineMode === 'create') {
        await sql.begin(async (tx) => {
            const newTimelineId = await createTimeline({ title: timelineName }, tx);
            await createPost({ timelineId: newTimelineId, date, title, body, link }, tx);
        })
    }
    else if (timelineMode === 'select') {
        await createPost({ timelineId, date, title, body, link });
    }


    revalidatePath('/timeline/[id]', 'page');
    return { data: data };
}

async function createTimeline(
    { title, description = '' }: { title: string, description?: string },
    tx?: TransactionSql
) {
    try {
        const query = tx ?? sql;
        const [result] = await query`
            INSERT INTO timelines (
                user_id,
                title,
                description
            )
            VALUES (
                ${PLACEHOLDER_USER_ID},
                ${title},
                ${description ?? ''}
            )
            RETURNING
                id
        `;
        return result.id;
    }
    catch (error) {
        console.error(error);
        console.error('Database error: Failed to Create Timeline');
        return { title, description };
    }

}

async function createPost(
    { timelineId, date, title, body, link }: {
        timelineId: string,
        date: string,
        title: string,
        body?: string,
        link?: string
    },
    tx?: TransactionSql
) {
    try {
        const query = tx ?? sql;
        await query`
            INSERT INTO posts (
                timeline_id,
                date,
                title,
                body,
                link
            )
            VALUES (
                ${timelineId},
                ${date}, 
                ${title}, 
                ${body ?? null}, 
                ${link ?? null}
            )
        `;
    }
    catch (error) {
        console.error(error);
        console.error('Database error: Failed to Create Post');
        return { timelineId, date, title, body, link };
    }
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