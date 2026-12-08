import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./app-sidebar/app-sidebar";
import { MobileSidebarTrigger } from "./app-sidebar/mobile-sidebar-trigger";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <Suspense>
                <AppSidebar />
            </Suspense>
            <SidebarInset>
                <header className='md:hidden fixed z-9 w-full h-(--header-height-mobile) px-5 bg-sidebar flex flex-row items-center'>
                    <MobileSidebarTrigger />
                    <Link href='/timeline' className='absolute left-1/2 -translate-x-1/2' >
                        <Image src={'/globe.svg'} width={30} height={30} alt={"Site Icon"} />
                    </Link>
                </header>
                <div className='w-full mt-(--header-height-mobile) md:mt-0 p-2 md:p-4'>
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}