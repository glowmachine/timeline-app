import AppHeader from "@/components/app-header/app-header";
import { MobileSidebarTrigger } from "@/components/app-header/mobile-sidebar-trigger";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Image from "next/image";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <AppHeader />
            <SidebarInset>
                <header className='h-12 md:hidden fixed w-full px-5 bg-sidebar flex flex-row items-center'>
                    <MobileSidebarTrigger />
                    <Image src={'globe.svg'} width={30} height={30} alt={"Site Icon"} className='absolute left-1/2 -translate-x-1/2' />
                </header>
                <div className='mt-12 md:mt-0 flex flex-col flex-1 p-4 md:overflow-y-auto'>
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}