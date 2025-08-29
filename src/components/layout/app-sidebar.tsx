'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarContent
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Wallet,
  PlusCircle,
  BarChart,
  User,
  PanelLeft,
  Settings,
  Flame,
} from 'lucide-react';
import { Button } from '../ui/button';

const navItems = [
  { href: '/', label: 'Home', icon: LayoutDashboard },
  { href: '/mint', label: 'Mint', icon: PlusCircle },
  { href: '/wallet', label: 'Wallet', icon: Wallet },
  { href: '/stats', label: 'Stats', icon: BarChart },
  { href: '/profile', label: 'Profile', icon: User },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
       <SidebarHeader className="p-4 justify-between flex flex-row items-center">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="w-8 h-8 text-primary">
                <Flame className="w-6 h-6" />
            </Button>
            <h2 className="text-lg font-bold tracking-tight text-primary group-data-[collapsible=icon]:hidden">
                LEGACY MP
            </h2>
        </div>
        <SidebarTrigger className="group-data-[collapsible=icon]:hidden" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Button
                asChild
                variant={pathname === item.href ? 'default' : 'ghost'}
                className="w-full justify-start gap-2"
              >
                <Link href={item.href}>
                  <item.icon className="size-4" />
                  <span className="group-data-[collapsible=icon]:hidden">
                    {item.label}
                  </span>
                </Link>
              </Button>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
         <Button variant="ghost" className="w-full justify-start gap-2">
            <Settings className="size-4" />
            <span className="group-data-[collapsible=icon]:hidden">Settings</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
