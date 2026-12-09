import { type Post } from "@/app/lib/definitions";
import { ExternalLinkIcon, GitBranchPlusIcon, ShareIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/app/lib/utils";
import CardOptions from "./card-options";

export default function Post({ data }: { data: Post }) {
    return (
        <div className='p-2 flex flex-row gap-2 not-last:border-b hover:bg-accent/50' key={data.id}>
            <article className='grow relative flex flex-col gap-3'>
                <CardOptions data={data} />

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
