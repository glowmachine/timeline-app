import { timeline, timelines as placeholderData } from "@/lib/placeholder-data";
import { LineDotRightHorizontalIcon } from "lucide-react";
import { useTimelineSearch } from "./timeline-search-context";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

interface TimelineLinksProps {
    timelines?: timeline[],
    count?: number,
}
export default function TimelineLinks({ timelines }: TimelineLinksProps) {
    const { query, count, setCount } = useTimelineSearch();
    const filteredData = query === ''
        ? placeholderData
        : placeholderData.filter(data => data.title.toLowerCase()
            .includes(query.toLowerCase()));

    return (<>
        {filteredData.slice(0, count).map(timeline =>
            <SidebarMenuItem key={timeline.id}>
                <SidebarMenuButton size='sm'>
                    <LineDotRightHorizontalIcon />
                    <span>{timeline.title}</span>
                </SidebarMenuButton>
            </SidebarMenuItem>)}
        {count < filteredData.length &&
            <SidebarMenuItem>
                <SidebarMenuButton size='sm'
                    onClick={() => setCount(prev => prev + 5)}>
                    <span className='text-sidebar-foreground/70'>Show more...</span>
                </SidebarMenuButton>
            </SidebarMenuItem>}
    </>);
}
