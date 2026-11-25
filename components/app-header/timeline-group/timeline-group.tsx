'use client';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Label } from "@/components/ui/label";
import { SidebarGroup, SidebarGroupLabel, SidebarGroupAction, SidebarGroupContent } from "@/components/ui/sidebar";
import { SearchIcon, SearchXIcon } from "lucide-react";
import TimelineLinks from "./timeline-links";
import TimelineSearch from "./timeline-search";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTimelineGroup } from "./use-timeline-group";
import { Timeline } from "@/app/lib/definitions";

interface TimelineGroupProps {
    timelines: Timeline[],
}
export default function TimelineGroup({ timelines }: TimelineGroupProps) {
    const { query, setQuery, filteredTimelines } = useTimelineGroup({ timelines });

    return (
        <SidebarGroup className='min-h-0 group-data-[collapsible=icon]:hidden'>
            <Collapsible className='group/collapsible flex min-h-0 flex-col'>
                <SidebarGroupLabel>
                    <span>My Timelines</span>
                    <SidebarGroupAction render={<CollapsibleTrigger />}
                        aria-label='Toggle timeline search'>
                        <SearchIcon className='group-data-open/collapsible:hidden' />
                        <SearchXIcon className='hidden group-data-open/collapsible:block' />
                    </SidebarGroupAction>
                </SidebarGroupLabel>
                <SidebarGroupContent>
                    <CollapsibleContent>
                        <Label htmlFor='timeline-search' className='sr-only'>
                            Timeline Search
                        </Label>
                        <TimelineSearch id='timeline-search' query={query} setQuery={setQuery} />
                    </CollapsibleContent>
                </SidebarGroupContent>
                <ScrollArea className='min-h-0 group-data-open/collapsible:mt-2'>
                    <TimelineLinks timelines={filteredTimelines} />
                </ScrollArea>
            </Collapsible>
        </SidebarGroup>);
}
