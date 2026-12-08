import { cache } from "react";
import { Post, Timeline, User } from "./definitions";
import sql from "./db";

async function fetchUser(userId: string) {
    let data: User[];
    try {
        data = await sql<User[]>`
            SELECT *
            FROM users
            where id = ${userId}
        `;

    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch user data.');
    }

    if (data.length === 0) {
        throw new Error('User not found.');
    }
    else {
        return data[0];
    }
}
async function fetchUserTimelines(userId: string) {
    try {
        const data = await sql<Timeline[]>`
            SELECT *
            FROM timelines
            WHERE user_id = ${userId}
        `
        return data;
    }
    catch (error) {
        console.error(error)
        throw new Error('Failed to fetch timeline data.');
    }
}
async function fetchTimeline(timelineId: string) {
    let data: Timeline[];
    try {
        data = await sql<Timeline[]>`
            SELECT *
            FROM timelines
            WHERE id = ${timelineId}
        `;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch timeline data.');
    }

    if (data.length === 0) {
        throw new Error('User not found.');
    }
    else {
        return data[0];
    }
}
async function fetchTimelinePosts(timelineId: string) {
    try {
        const data = await sql<Post[]>`
            SELECT *
            FROM posts
            WHERE timeline_id = ${timelineId}
        `
        return data;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch post data.');
    }
}

//cache
export const getUser = cache(fetchUser);
export const getUserTimelines = cache(fetchUserTimelines);
export const getTimeline = cache(fetchTimeline);
export const getTimelinePosts = cache(fetchTimelinePosts);