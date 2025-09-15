
'use client';

import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { FileText, Film, Home, LayoutDashboard, LogOut, Menu, Search, Settings, Users, type LucideIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { Loader } from 'lucide-react';
import type { User as FirebaseUser } from 'firebase/auth';


type NavItem = {
    href: string;
    label: string;
    icon: LucideIcon;
};

const navItems: NavItem[] = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/content', label: 'Content', icon: Film },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
  { href: '/admin/logs', label: 'Logs', icon: FileText },
];

const AdminNav = () => {
    const pathname = usePathname();
  
    return (
      <>
        <Link href="/home" className="mb-10 flex items-center gap-2 text-white hover:text-blue-200 transition-colors">
          <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
            <Home className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-xl font-bold">Admin Panel</h1>
        </Link>
        <nav className="flex flex-col gap-2">
          {navItems.map(item => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-4 py-2.5 font-medium transition-colors",
                pathname === item.href
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto">
          <Link href="/" className="flex items-center gap-3 rounded-md px-4 py-2.5 font-medium text-gray-300 hover:bg-gray-700">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Link>
        </div>
      </>
    );
};

// For this demo, we'll hardcode an admin email. In a real app, this would come from a database or custom claims.
const ADMIN_EMAIL = 'eren.y@example.com';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [isAuthorized, setIsAuthorized] = useState(false);
    const router = useRouter();
    
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                // Simple role check
                if (currentUser.email === ADMIN_EMAIL) {
                    setIsAuthorized(true);
                } else {
                    // If not an admin, redirect to home page
                    router.push('/home');
                }
            } else {
                router.push('/login');
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, [router]);
    
    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Loader className="h-8 w-8 animate-spin" />
            </div>
        );
    }
    
    // Only render the admin layout if the user is authorized
    if (!isAuthorized) {
        return null;
    }


    return (
        <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
            <div className="flex flex-1">
                <aside className="hidden w-64 flex-col shrink-0 border-r border-gray-700 bg-gray-800 p-6 text-white lg:flex">
                    <AdminNav />
                </aside>
                <main className="flex-1 bg-gray-100 p-6 dark:bg-gray-900 lg:p-10">
                    <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="lg:hidden bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                                    <Menu className="h-6 w-6 text-gray-800 dark:text-white" />
                                    <span className="sr-only">Open menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="bg-gray-800 text-white p-6 border-r-0">
                                <SheetHeader>
                                    <SheetTitle className="sr-only">Admin Menu</SheetTitle>
                                    <SheetDescription className="sr-only">
                                        Navigation panel for the admin dashboard.
                                    </SheetDescription>
                                </SheetHeader>
                                <div className="flex h-full flex-col">
                                    <AdminNav />
                                </div>
                            </SheetContent>
                        </Sheet>
                        <div className="relative flex-1 max-w-xs ml-auto">
                            <Input
                                className="w-full rounded-md border-gray-300 bg-white py-2 pl-10 pr-4 text-gray-900 transition-colors duration-200 focus:border-blue-600 focus:ring-blue-600 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
                                placeholder="Global search..."
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        </div>
                    </header>
                    {children}
                </main>
            </div>
        </div>
    )
}
