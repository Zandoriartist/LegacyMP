import { MobileBottomNav } from '@/components/layout/mobile-bottom-nav';
import { AppSidebar } from '@/components/layout/app-sidebar';
import {
  SidebarProvider,
} from '@/components/ui/sidebar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="md:flex">
        <AppSidebar />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <MobileBottomNav />
      </div>
    </SidebarProvider>
  );
}
