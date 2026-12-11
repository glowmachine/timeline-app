'use client'

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { LayersPlusIcon, PlusSquareIcon, StickyNotePlusIcon } from "lucide-react";
import { useState } from "react";

export default function AddDropdown() {
    const [activeDialog, setActiveDialog] = useState<'note' | 'timeline' | null>(null);

    function closeDialog(open: boolean) {
        if (!open) setActiveDialog(null);
    }

    return (<>
        <DropdownMenu>
            <DropdownMenuTrigger render={<SidebarMenuButton />}>
                <PlusSquareIcon />
                <span>Add</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setActiveDialog('note')}>
                    <StickyNotePlusIcon /><span>Note</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveDialog('timeline')}>
                    <LayersPlusIcon /><span>Timeline</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>


        <Dialog open={activeDialog === 'note'} onOpenChange={closeDialog}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>New Note</DialogTitle>
                    <DialogDescription>Making a note.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button>Add</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        <Dialog open={activeDialog === 'timeline'} onOpenChange={closeDialog}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>New Timeline</DialogTitle>
                    <DialogDescription>Making a timeline.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button>Create</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </>);
}
