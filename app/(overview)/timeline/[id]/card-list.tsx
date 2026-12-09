'use client';

import Card from "./card";
import { Post } from "@/app/lib/definitions";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function CardList({ posts }: { posts: Post[] }) {
    const [count, setCount] = useState(5);

    return (<>
        {posts.length === 0 && <div className='p-2 inline-flex justify-center'>Nothing to see here...</div>}
        {posts.slice(0, count).map(post =>
            <Card key={post.id} data={post} />
        )}
        {count < posts.length && <Button variant='link' onClick={() => setCount(prev => prev + 5)}>
            Show More...
        </Button>}
    </>);
}