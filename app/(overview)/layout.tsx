import AppHeader from "@/components/app-header/app-header";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
                <AppHeader />
                <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
            </div>
        </SidebarProvider>
    );
}