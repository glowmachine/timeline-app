import { timelines } from "@/lib/placeholder-data";
import { SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";
import { LineDotRightHorizontalIcon } from "lucide-react";
import { useState } from "react";

export default function TimelineLinks() {
    const [showing, setShowing] = useState(5);

    return (
        <>
            {timelines.slice(0, showing).map(timeline =>
                <SidebarMenuItem key={timeline.id}>
                    <SidebarMenuButton size='sm'>
                        <LineDotRightHorizontalIcon />
                        <span>{timeline.title}</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>)}
            {showing < timelines.length &&
                <SidebarMenuItem>
                    <SidebarMenuButton size='sm'
                        onClick={() => setShowing(prev => prev + 5)}>
                        <span className='text-sidebar-foreground/70'>Show more...</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>}
        </>
    );
}
