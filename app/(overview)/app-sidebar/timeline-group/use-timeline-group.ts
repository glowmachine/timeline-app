import { debounce } from "@/app/lib/debounce";
import { Timeline } from "@/app/lib/definitions";
import { useEffect, useMemo, useState } from "react";

export function useTimelineGroup({ timelines }: { timelines: Timeline[] }) {
    const [query, setQuery] = useState('');
    const [filteredTimelines, setFilteredTimelines] = useState(timelines);
    const debouncedFilter = useMemo(() => {
        return debounce((query: string) => {
            setFilteredTimelines(timelines.filter(timeline =>
                timeline.title.toLowerCase()
                    .includes(query.toLowerCase()))
            )
        }, 1000);
    }, [timelines]);

    useEffect(() => {
        debouncedFilter(query);
        return () => debouncedFilter.cancel();
    }, [query, debouncedFilter]);

    return {
        query, setQuery,
        filteredTimelines,
    };
}