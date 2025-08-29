import { MobileBottomNav } from '@/components/layout/mobile-bottom-nav';
import { AppSidebar } from '@/components/layout/app-sidebar';
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Flame } from 'lucide-react';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex-1 flex flex-col md:pl-[3rem]">
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur-sm md:hidden">
          <div className="flex items-center gap-2 font-bold text-primary">
            <Flame className="h-6 w-6" />
            <span>LEGACY MP</span>
          </div>
        </header>
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <MobileBottomNav />
      </div>
    </SidebarProvider>
  );
}
