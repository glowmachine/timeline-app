import { LineDotRightHorizontalIcon } from "lucide-react";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { Timeline } from "@/app/lib/definitions";
import Link from "next/link";
import { useState } from "react";

interface TimelineLinksProps {
    timelines: Timeline[],
}
export default function TimelineLinks({ timelines }: TimelineLinksProps) {
    const [count, setCount] = useState(5);

    return (<>
        {timelines.slice(0, count).map(timeline =>
            <SidebarMenuItem key={timeline.id}>
                <SidebarMenuButton size='sm'
                    render={<Link href={`/timeline/${timeline.id}`} />}
                >
                    <LineDotRightHorizontalIcon />
                    <span>{timeline.title}</span>
                </SidebarMenuButton>
            </SidebarMenuItem>)}
        {count < timelines.length &&
            <SidebarMenuItem>
                <SidebarMenuButton size='sm'
                    onClick={() => setCount(prev => prev + 5)}>
                    <span className='text-sidebar-foreground/70'>Show more...</span>
                </SidebarMenuButton>
            </SidebarMenuItem>}
    </>);
}
