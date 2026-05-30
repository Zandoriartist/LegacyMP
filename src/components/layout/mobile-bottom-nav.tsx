
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from './app-sidebar';
import { cn } from '@/lib/utils';

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm md:hidden">
      <div
        className="grid h-16 items-center justify-around"
        style={{ gridTemplateColumns: `repeat(${navItems.length}, minmax(0, 1fr))` }}
      >
        {navItems.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground transition-colors',
              pathname === item.href ? 'text-primary' : 'hover:text-foreground'
            )}
          >
            <item.icon
              className={cn(
                'h-6 w-6',
                pathname === item.href ? 'text-primary' : ''
              )}
            />
            <span className="truncate text-xs">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
