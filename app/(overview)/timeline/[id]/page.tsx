import { Suspense } from "react";
import Header from "./header";
import Posts from "./posts";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
    return (
        <main className='mx-auto md:w-[clamp(375px,100vw,800px)] flex flex-col
            overflow-y-auto scrollbar-none scrollbar-gutter-stable'
        >
            <Suspense><Header params={params} /></Suspense>
            <Suspense><Posts params={params} /></Suspense>
        </main>
    );
}