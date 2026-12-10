'use client';

import { deletePost } from "@/app/lib/actions";
import { Post } from "@/app/lib/definitions";
import { formatDate } from "@/app/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { ExternalLinkIcon, GitBranchPlusIcon, ShareIcon, EllipsisIcon } from "lucide-react";
import { useState } from "react";
import { DialogContent, DialogHeader, DialogFooter, Dialog, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem } from "@/components/ui/dropdown-menu";


function PostList({ posts }: { posts: Post[] }) {
    const [count, setCount] = useState(5);

    return (<>
        {posts.length === 0 && <div className='p-2 inline-flex justify-center'>Nothing to see here...</div>}
        {posts.slice(0, count).map(post =>
            <PostCard key={post.id} data={post} />
        )}
        {count < posts.length && <Button variant='link' onClick={() => setCount(prev => prev + 5)}>
            Show More...
        </Button>}
    </>);
}

function PostCard({ data }: { data: Post }) {
    return (
        <div className='p-2 flex flex-row gap-2 not-last:border-b hover:bg-accent/50' key={data.id}>
            <article className='grow relative flex flex-col gap-3'>
                <PostCardOptions data={data} />

                <header>
                    <h1 className='text-sm'>{formatDate(data.date)}</h1>
                    <h2 className='font-semibold md:text-lg'>{data.title}</h2>
                </header>
                <section className='mr-2 flex items-start'>
                    <p className='grow line-clamp-3 md:line-clamp-5'>{data.body}</p>
                    <div className='shrink-0 ml-3 size-20 md:size-30 bg-accent-foreground' />
                </section>
                <footer>
                    <div className='flex flex-row justify-end gap-2'>
                        <a href={data?.link ?? '#'} target='_blank' rel='noreferrer noopener'
                            className={`${buttonVariants({ variant: "default", size: "sm" })} mr-auto`}
                        >
                            <ExternalLinkIcon />Source
                        </a>

                        <Button><GitBranchPlusIcon />Connect</Button>
                        <Button><ShareIcon />Share</Button>
                    </div>
                </footer>
            </article>
        </div>
    );
}

function PostCardOptions({ data }: { data: Post }) {
    const [open, setOpen] = useState(false);
    const deletePostWithId = deletePost.bind(null, data.id);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button size='icon' variant='ghost'
                    className='absolute top-0 right-0 hover:bg-accent-foreground/20' />}
                >
                    <EllipsisIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuGroup>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem variant='destructive' onClick={() => setOpen(true)}>
                            Delete
                        </ DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Are you absolutely sure?</DialogTitle>
                    <DialogDescription>
                        This action cannot be undone. This will permanently delete this post remove it from our servers.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant='destructive' onClick={deletePostWithId}>Delete</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export {
    PostList,
    PostCard,
    PostCardOptions,
}