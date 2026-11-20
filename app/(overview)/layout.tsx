import AppHeader from "@/components/app-header/app-header";
import { MobileSidebarTrigger } from "@/components/app-header/mobile-sidebar-trigger";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Image from "next/image";
import Link from "next/link";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <AppHeader />
            <SidebarInset>
                <header className='md:hidden fixed z-9 w-full h-(--header-height-mobile) px-5 bg-sidebar flex flex-row items-center'>
                    <MobileSidebarTrigger />
                    <Link href='/timeline' className='absolute left-1/2 -translate-x-1/2' >
                        <Image src={'globe.svg'} width={30} height={30} alt={"Site Icon"} />
                    </Link>
                </header>
                <main className='mx-auto mt-(--header-height-mobile) md:mt-0 p-2 md:p-4'>
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}