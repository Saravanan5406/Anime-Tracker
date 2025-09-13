
'use client';

import { usePathname } from 'next/navigation';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';

const NO_LAYOUT_ROUTES = ['/'];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const showLayout = !NO_LAYOUT_ROUTES.includes(pathname);

  if (!showLayout) {
    if (pathname === '/') {
       return <>{children}</>
    }
  }

  // Auth pages (login, signup, etc.) have their own layout
  if (['/login', '/signup', '/forgot-password'].includes(pathname)) {
    return (
       <div className="flex-1 flex flex-col min-h-screen">
          <main className="flex-1 flex flex-col items-center justify-center">{children}</main>
        </div>
    )
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
    