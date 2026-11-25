import { Dispatch, SetStateAction } from "react";
import { Input } from "@/components/ui/input";

const styleClearButton = `[&::-webkit-search-cancel-button]:hidden`;

interface TimelineSearchProps {
    id: string,
    query: string,
    setQuery: Dispatch<SetStateAction<string>>,
}
export default function TimelineSearch({ id, query, setQuery }: TimelineSearchProps) {
    return (
        <Input
            id={id}
            type='search'
            placeholder='Search...'
            className={`rounded-sm ${styleClearButton}`}
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
        />
    );
}