import { CircleQuestionMarkIcon, HomeIcon, LayersPlusIcon, LogOutIcon, MenuIcon, PlusSquareIcon, SettingsIcon, StickyNotePlusIcon } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarMenu, SidebarMenuAction, SidebarMenuButton, SidebarMenuItem, SidebarRail, SidebarTrigger } from "../ui/sidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "../ui/dropdown-menu";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import TimelineGroup from "./timeline-group/timeline-group";
import { MobileSidebarTrigger } from "./mobile-sidebar-trigger";

export default function AppHeader() {
    return (<>
        <header className='md:hidden fixed top-0 w-full p-2 bg-sidebar flex flex-row items-center'>
            <MobileSidebarTrigger />
            <Image src={'globe.svg'} width={30} height={30} alt={"Site Icon"} className='absolute left-1/2 -translate-x-1/2' />
        </header>

        <Sidebar>
            <SidebarHeader className='hidden md:block'>
                <SidebarMenu>
                    <SidebarMenuButton render={<Link href='/' />} tooltip='/'
                        size='lg' className='hover:bg-transparent active:bg-transparent'>
                        <div className='shrink-0 grid place-items-center size-8 rounded-full border border-sidebar-primary bg-sidebar-primary'>
                            <Image src={'globe.svg'} width={15} height={15} alt={"Site Icon"} />
                        </div>
                        <span className='text-lg font-bold'>Timeline</span>
                    </SidebarMenuButton>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent className='mx-4'>
                <SidebarGroup>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton tooltip='Main'>
                                <HomeIcon />
                                <span>Main</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <DropdownMenu>
                                <DropdownMenuContent>
                                    <DropdownMenuItem>
                                        <StickyNotePlusIcon />
                                        <span>Note</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <LayersPlusIcon />
                                        <span>Timeline</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                                <DropdownMenuTrigger render={<SidebarMenuButton />}>
                                    <PlusSquareIcon />
                                    <span>Add</span>
                                </DropdownMenuTrigger>
                            </DropdownMenu>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroup>

                <TimelineGroup />
            </SidebarContent>

            <SidebarFooter className='order-first md:order-last md:mt-auto'>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuContent>
                                <DropdownMenuItem>
                                    <SettingsIcon />
                                    <span>Settings</span>
                                </DropdownMenuItem>
                                <DropdownMenuSub>
                                    <DropdownMenuSubTrigger>
                                        <CircleQuestionMarkIcon />
                                        <span>Help</span>
                                    </DropdownMenuSubTrigger>
                                    <DropdownMenuPortal>
                                        <DropdownMenuSubContent>
                                            <DropdownMenuItem>FAQs</DropdownMenuItem>
                                            <DropdownMenuItem>Contact Us</DropdownMenuItem>
                                        </DropdownMenuSubContent>
                                    </DropdownMenuPortal>
                                </DropdownMenuSub>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>
                                    <LogOutIcon />
                                    <span>Logout</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>

                            <SidebarMenuButton render={<DropdownMenuTrigger />} size='lg'>
                                <Avatar>
                                    <AvatarImage src='https://github.com/shadcn.png'
                                        className='grayscale' alt='@shadcn'
                                    />
                                    <AvatarFallback>CN</AvatarFallback>
                                </Avatar>
                                <div className='flex flex-col text-xs'>
                                    <span>Jane Doe</span>
                                    <span>@username1234</span>
                                </div>
                            </SidebarMenuButton>
                            <SidebarMenuAction render={<DropdownMenuTrigger />}
                                className='size-8 rounded-md top-1/2! -translate-y-1/2 mr-2'>
                                <MenuIcon />
                            </SidebarMenuAction>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SidebarTrigger className='absolute bg-accent border-accent-foreground top-15 -right-4' />
        </Sidebar>
    </>);
}
