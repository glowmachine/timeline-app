import { CircleQuestionMarkIcon, HomeIcon, LayersPlusIcon, LogOutIcon, MenuIcon, PlusSquareIcon, SearchIcon, SearchXIcon, SettingsIcon, StickyNotePlusIcon } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuAction, SidebarMenuButton, SidebarMenuItem, SidebarRail } from "../ui/sidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "../ui/dropdown-menu";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import TimelineSearch from "./timeline-search";
import { TimelineSearchProvider } from "./timeline-search-context";
import TimelineLinks from "./timeline-links";
import { Label } from "../ui/label";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";

export default function AppHeader() {
    return (
        <Sidebar collapsible='icon'>
            <SidebarHeader>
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

            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton tooltip='Main'>
                                <HomeIcon />
                                <span>Main</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuContent side='right'>
                                <DropdownMenuItem>
                                    <StickyNotePlusIcon />
                                    <span>Note</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <LayersPlusIcon />
                                    <span>Timeline</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                            <SidebarMenuButton render={<DropdownMenuTrigger />} tooltip='Add'>
                                <PlusSquareIcon />
                                <span>Add</span>
                            </SidebarMenuButton>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarGroup>

                <SidebarGroup className='group-data-[collapsible=icon]:hidden'>
                    <TimelineSearchProvider>
                        <Collapsible className='group/collapsible'>
                            <SidebarGroupLabel>
                                <span>My Timelines</span>
                                <SidebarGroupAction render={<CollapsibleTrigger />}
                                    aria-label='Toggle timeline search'>
                                    <SearchIcon className='group-data-open/collapsible:hidden' />
                                    <SearchXIcon className='hidden group-data-open/collapsible:block' />
                                </SidebarGroupAction>
                            </SidebarGroupLabel>
                            <SidebarGroupContent>
                                <CollapsibleContent>
                                    <Label htmlFor='timeline-search' className='sr-only'>
                                        Timeline Search
                                    </Label>
                                    <TimelineSearch id='timeline-search' />
                                </CollapsibleContent>
                            </SidebarGroupContent>
                        </Collapsible>
                        <TimelineLinks />
                    </TimelineSearchProvider>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className='mt-auto'>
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
                                        Help</DropdownMenuSubTrigger>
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

            <SidebarRail />
            {/* <SidebarTrigger className='absolute bg-accent border-accent-foreground top-15 -right-4' /> */}
        </Sidebar >
    );
}
