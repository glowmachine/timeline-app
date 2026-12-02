'use client';

import { useSidebar } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface MobileSidebarTriggerProps {
    className?: string,
}
export function MobileSidebarTrigger({ className }: MobileSidebarTriggerProps) {
    const { toggleSidebar } = useSidebar();

    return <button onClick={toggleSidebar} className={className}>
        <Avatar>
            <AvatarImage src='https://github.com/shadcn.png'
                className='grayscale' alt='@shadcn'
            />
            <AvatarFallback>CN</AvatarFallback>
        </Avatar>
    </button>
}