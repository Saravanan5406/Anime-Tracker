
'use client';

import { Search, Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent, useEffect } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from '@/components/ui/separator';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';


const initialNotifications = [
  {
    id: 1,
    title: 'New Episode: Spy x Family',
    description: 'Season 1, Episode 6 "The Friendship Scheme" is now available.',
    href: '/watchlist/21',
    read: false,
  },
  {
    id: 2,
    title: 'AI Recommendation',
    description: 'Based on your watchlist, you might like "Mob Psycho 100".',
    href: '/watchlist/26',
    read: false,
  },
  {
    id: 3,
    title: 'New Show Added',
    description: '"Haikyuu!!" has been added to the library.',
    href: '/watchlist/27',
    read: false,
  }
];

const DISMISSED_NOTIFICATIONS_KEY = 'dismissed-notifications';


export function Header() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const dismissedIdsString = localStorage.getItem(DISMISSED_NOTIFICATIONS_KEY);
    if (dismissedIdsString) {
      const dismissedIds = JSON.parse(dismissedIdsString) as number[];
      setNotifications(prev => prev.filter(n => !dismissedIds.includes(n.id)));
    }
  }, []);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };
  
  const handleNotificationClick = (notificationId: number) => {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
      router.push(notification.href);
      
      const dismissedIdsString = localStorage.getItem(DISMISSED_NOTIFICATIONS_KEY);
      const dismissedIds = dismissedIdsString ? JSON.parse(dismissedIdsString) as number[] : [];
      const newDismissedIds = [...dismissedIds, notificationId];
      localStorage.setItem(DISMISSED_NOTIFICATIONS_KEY, JSON.stringify(newDismissedIds));

      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      if (notifications.length - 1 === 0) {
        setPopoverOpen(false);
      }
    }
  };


  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur sm:px-6">
      <div className="md:hidden">
         <Logo />
      </div>
      <SidebarTrigger className="hidden md:flex" />
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="ml-auto flex flex-1 items-center justify-end gap-2 sm:gap-4">
            <ThemeToggle />
            <form onSubmit={handleSearch} className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  name="search"
                  placeholder="Search..."
                  className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[336px]"
                />
            </form>
        <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                 <span className="absolute top-0 right-0 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                  </span>
              )}
              <span className="sr-only">Notifications</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="font-medium leading-none">Notifications</h4>
                {unreadCount > 0 ? (
                   <p className="text-sm text-muted-foreground">
                    You have {unreadCount} unread messages.
                  </p>
                ) : (
                   <p className="text-sm text-muted-foreground">
                    You have no new messages.
                  </p>
                )}
              </div>
              <Separator />
              <div className="grid gap-2">
                 {notifications.length > 0 ? (
                    notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className="grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0 cursor-pointer hover:bg-accent/50 -mx-2 px-2 py-1 rounded-md"
                        onClick={() => handleNotificationClick(notification.id)}
                      >
                        <span className="flex h-2 w-2 translate-y-1 rounded-full bg-sky-500" />
                        <div className="grid gap-1">
                          <p className="text-sm font-medium">
                           {notification.title}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {notification.description}
                          </p>
                        </div>
                      </div>
                    ))
                ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">All caught up!</p>
                )}
              </div>
            </div>
          </PopoverContent>
        </Popover>
        <Button variant="ghost" size="icon" asChild>
          <Link href="/account">
            {user ? (
               <Avatar className="h-8 w-8">
                  <AvatarImage src={user.photoURL || undefined} alt={user.displayName || ""} />
                  <AvatarFallback>{getInitials(user.displayName || 'U')}</AvatarFallback>
                </Avatar>
            ) : (
              <User className="h-5 w-5" />
            )}
            <span className="sr-only">Profile</span>
          </Link>
        </Button>
      </div>
      </div>
    </header>
  );
}
