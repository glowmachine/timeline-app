'use client';
import { Timeline } from "@/app/lib/definitions";
import { createContext, useContext } from "react";

const TimelinesContext = createContext<Timeline[] | null>(null);

export function TimelinesProvider({ timelines, children }: { timelines: Timeline[]; children: React.ReactNode }) {
    return <TimelinesContext.Provider value={timelines}>{children}</TimelinesContext.Provider>;
}

export function useTimelines() {
    const ctx = useContext(TimelinesContext);
    if (!ctx) throw new Error("useTimelines must be used inside TimelinesProvider");
    return ctx;
}