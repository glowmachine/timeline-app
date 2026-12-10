import { getTimelinePosts } from "@/app/lib/data";
import { PostList } from "./ui/post-list";

export default async function Posts({ params }: { params: Promise<{ id: string }> }) {
    const { id: timelineId } = await params;
    const posts = await getTimelinePosts(timelineId);

    return (
        <PostList posts={posts} />
    );
}
