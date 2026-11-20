import { LineDotRightHorizontalIcon } from "lucide-react";
import { useTimelineSearch } from "./timeline-search-context";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { timelines } from "@/app/lib/placeholder-data";

export default function TimelineLinks() {
    const { query, count, setCount } = useTimelineSearch();
    const filteredData = query === ''
        ? timelines
        : timelines.filter(data => data.title.toLowerCase()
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
