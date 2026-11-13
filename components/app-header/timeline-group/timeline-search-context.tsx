'use client';

import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useMemo, useState } from 'react';

const TimelineSearchContext = createContext<TimelineSearchContextValue | null>(null);
type TimelineSearchContextValue = {
    input: string, setInput: Dispatch<SetStateAction<string>>,
    query: string, setQuery: Dispatch<SetStateAction<string>>,
    count: number, setCount: Dispatch<SetStateAction<number>>,
}

export function TimelineSearchProvider({ children }: { children: ReactNode }) {
    const [input, setInput] = useState('');
    const [query, setQuery] = useState('');
    const [count, setCount] = useState(5);

    const value = useMemo(() => ({
        input, setInput,
        query, setQuery,
        count, setCount,
    }), [input, query, count]);
    return (
        <TimelineSearchContext.Provider value={value}>
            {children}
        </TimelineSearchContext.Provider>
    );
}

export function useTimelineSearch() {
    const context = useContext(TimelineSearchContext);
    if (!context) {
        throw new Error(
            'useTimelineSearch must be used within a TimelineSearchProvider'
        );
    }
    return context;
}