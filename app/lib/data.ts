import { cache } from "react";
import { users, timelines, posts } from "./placeholder-data";

async function fetchUser(userId: string) {
    try {
        const data = users.find(user => user.id === userId);
        return data;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch user data.');
    }
}
async function fetchUserTimelines(userId: string) {
    try {
        const data = timelines.filter(timeline => timeline.user_id === userId);
        return data;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch timeline data.');
    }
}
async function fetchTimeline(timelineId: string) {
    try {
        const data = timelines.find(timeline => timeline.id === timelineId);
        return data;
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch timeline data.');
    }
}
async function fetchTimelinePosts(timelineId: string) {
    try {
        const data = posts.filter(post => post.timeline_id === timelineId);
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