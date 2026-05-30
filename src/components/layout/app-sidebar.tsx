'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarFooter,
  SidebarTrigger,
  SidebarContent,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Wallet,
  PlusCircle,
  BarChart,
  User,
  Settings,
  Flame,
  Keyboard,
} from 'lucide-react';
import { Button } from '../ui/button';

export const navItems = [
  { href: '/', label: 'Home', icon: LayoutDashboard },
  { href: '/mint', label: 'Mint', icon: PlusCircle },
  { href: '/wallet', label: 'Wallet', icon: Wallet },
  { href: '/stats', label: 'Stats', icon: BarChart },
  { href: '/web3-typing', label: 'Typing', icon: Keyboard },
  { href: '/profile', label: 'Profile', icon: User },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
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
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                  className="w-full justify-start gap-2"
                >
                  <div>
                    <item.icon className="size-4" />
                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.label}
                    </span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SidebarMenuButton
          tooltip="Settings"
          className="w-full justify-start gap-2"
        >
          <Settings className="size-4" />
          <span className="group-data-[collapsible=icon]:hidden">
            Settings
          </span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
