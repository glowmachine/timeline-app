import { getTimelinePosts } from "@/app/lib/data";
import CardList from "./card-list";

export default async function Posts({ params }: { params: Promise<{ id: string }> }) {
    const { id: timelineId } = await params;
    const posts = await getTimelinePosts(timelineId);

    return (
        <CardList posts={posts} />
    );
}
