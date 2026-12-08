import { CircleQuestionMarkIcon, HomeIcon, LayersPlusIcon, LogOutIcon, MenuIcon, PlusSquareIcon, SettingsIcon, StickyNotePlusIcon } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarMenu, SidebarMenuAction, SidebarMenuButton, SidebarMenuItem, SidebarTrigger } from "@/components/ui/sidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import Link from "next/link";
import Image from "next/image";
import TimelineGroup from "./timeline-group/timeline-group";
import { getUser, getUserTimelines } from "@/app/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function AppSidebar() {
    const user = await getUser('ba8ba4a8-3d5f-434a-b1e7-25e3a5358fb1');
    const timelines = await getUserTimelines(user.id);

    return (
        <Sidebar className='h-full'>
            <SidebarTrigger className='absolute bg-accent border-accent-foreground top-15 -right-4' />
            <div className='flex flex-col h-full group-data-[collapsible=offcanvas]:invisible transition-[visibility] duration-200'>
                <SidebarHeader className='hidden md:block'>
                    <SidebarMenu>
                        <SidebarMenuButton render={<Link href='/' />} tooltip='/'
                            size='lg' className='hover:bg-transparent active:bg-transparent'>
                            <div className='shrink-0 grid place-items-center size-8 rounded-full border border-sidebar-primary bg-sidebar-primary'>
                                <Image src={"/globe.svg"} width={15} height={15} alt={"Site Icon"} />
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
                    <TimelineGroup timelines={timelines} />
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
                                        <span>@{user.username}</span>
                                        <span>{user.email}</span>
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
            </div>
        </Sidebar>
    );
}
