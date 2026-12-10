import { getTimeline } from "@/app/lib/data";
import NotFound from "./not-found";
import HeaderOptions from "./ui/header-options";

export default async function Header({ params }: { params: Promise<{ id: string }> }) {
    const { id: timelineId } = await params;
    const timeline = await getTimeline(timelineId);
    if (!timeline) return <NotFound />;

    return (
        <header className='relative pb-2 md:pb-4 border-b'>
            <h1 className='text-2xl font-semibold mb-2'>{timeline.title}</h1>
            <p>{timeline.description}</p>
            <HeaderOptions data={timeline} />
        </header>
    );
}
