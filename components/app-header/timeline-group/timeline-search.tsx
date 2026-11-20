'use client';

import { useMemo } from "react";
import { useTimelineSearch } from "./timeline-search-context";
import { Input } from "@/components/ui/input";
import { debounce } from "@/app/lib/debounce";

const styleClearButton = `[&::-webkit-search-cancel-button]:hidden`;

interface TimelineSearchProps {
    id: string
}
export default function TimelineSearch({ id }: TimelineSearchProps) {
    const { input, setInput, setQuery } = useTimelineSearch();
    const debouncedSetQuery = useMemo(
        () => debounce((value: string) => setQuery(value), 500)
        , [setQuery]);

    return (
        <Input
            id={id}
            type='search'
            placeholder='Search...'
            className={`rounded-sm ${styleClearButton}`}
            autoFocus
            value={input}
            onChange={(e => {
                setInput(e.target.value);
                debouncedSetQuery(e.target.value);
            })}
        />
    );
}