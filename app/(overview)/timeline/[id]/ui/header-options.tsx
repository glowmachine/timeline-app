'use client';

import { deleteTimeline } from "@/app/lib/actions";
import { Timeline } from "@/app/lib/definitions";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { EllipsisIcon } from "lucide-react";
import { useState } from "react";

export default function HeaderOptions({ data }: { data: Timeline }) {
    const [open, setOpen] = useState(false);
    const deleteTimelineWithId = deleteTimeline.bind(null, data.id);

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
                    <DialogDescription>This action cannot be undone. This will permanently delete this timeline and its posts and remove them from our servers.</DialogDescription>
                    <DialogFooter>
                        <Button variant='destructive' onClick={deleteTimelineWithId}>Delete</Button>
                    </DialogFooter>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
}