import { getTimeline } from "@/app/lib/data";
import NotFound from "./not-found";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { EllipsisIcon } from "lucide-react";

export default async function Header({ params }: { params: Promise<{ id: string }> }) {
    const { id: timelineId } = await params;
    const timeline = await getTimeline(timelineId);
    if (!timeline) return <NotFound />;

    return (
        <header className='relative pb-2 md:pb-4 border-b'>
            <h1 className='text-2xl font-semibold mb-2'>{timeline.title}</h1>
            <p>{timeline.description}</p>
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button size='icon' variant='ghost'
                    className='absolute top-0 right-2 hover:bg-accent-foreground/20' />}
                >
                    <EllipsisIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuGroup>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem variant='destructive'>Delete</DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </header>
    );
}
