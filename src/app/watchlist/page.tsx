
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { mockShows } from '@/lib/data';
import type { WatchlistStatus, Show } from '@/lib/types';
import { ShowCard } from '@/components/show-card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

const watchlistStatuses: WatchlistStatus[] = [
  'Watching',
  'Completed',
  'On Hold',
  'Dropped',
  'Plan to Watch',
];

const WATCHLIST_KEY = 'user-watchlist-shows';

export default function WatchlistPage() {
  const [shows, setShows] = useState<Show[]>([]);

  useEffect(() => {
    // On component mount, check if there's a watchlist in localStorage
    const storedShowsString = localStorage.getItem(WATCHLIST_KEY);
    if (storedShowsString) {
      setShows(JSON.parse(storedShowsString));
    } else {
      // If not, initialize it with the mock data
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(mockShows));
      setShows(mockShows);
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight font-headline">My Watchlist</h1>
        <Button asChild>
          <Link href="/watchlist/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Custom Show
          </Link>
        </Button>
      </div>
      <Tabs defaultValue="Watching" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:w-auto sm:grid-cols-5">
            {watchlistStatuses.map((status) => (
                <TabsTrigger key={status} value={status}>{status}</TabsTrigger>
            ))}
        </TabsList>

        {watchlistStatuses.map((status) => {
          const filteredShows = shows.filter((show) => show.status === status);
          return (
            <TabsContent key={status} value={status}>
              {filteredShows.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                  {filteredShows.map((show) => (
                    <ShowCard key={show.id} show={show} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
                    <h3 className="text-lg font-semibold text-muted-foreground">No shows here... yet!</h3>
                    <p className="text-sm text-muted-foreground">Add shows to your '{status}' list to see them here.</p>
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
