import { type Post } from "@/app/lib/definitions";
import { EllipsisIcon, ExternalLinkIcon, GitBranchPlusIcon, ShareIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { formatDate } from "@/app/lib/utils";

export default function Post({ data }: { data: Post }) {
    return (
        <div className='p-2 flex flex-row gap-2 not-last:border-b hover:bg-accent/50' key={data.id}>
            <article className='grow relative flex flex-col gap-3'>
                <DropdownMenu>
                    <DropdownMenuTrigger render={<Button size='icon' variant='ghost'
                        className='absolute top-0 right-0 hover:bg-accent-foreground/20' />}
                    >
                        <EllipsisIcon />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuGroup>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem variant='destructive'>Delete</DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>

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
