import { deletePost } from "@/app/lib/actions";
import { Post } from "@/app/lib/definitions";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { EllipsisIcon } from "lucide-react";
import { useState } from "react";

export default function CardOptions({ data }: { data: Post }) {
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
