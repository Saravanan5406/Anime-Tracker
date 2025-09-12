import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { mockShows } from '@/lib/data';
import type { WatchlistStatus } from '@/lib/types';
import { ShowCard } from '@/components/show-card';

const watchlistStatuses: WatchlistStatus[] = [
  'Watching',
  'Completed',
  'On Hold',
  'Dropped',
  'Plan to Watch',
];

export default function WatchlistPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight font-headline">My Watchlist</h1>
      <Tabs defaultValue="Watching" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:w-auto sm:grid-cols-5">
            {watchlistStatuses.map((status) => (
                <TabsTrigger key={status} value={status}>{status}</TabsTrigger>
            ))}
        </TabsList>

        {watchlistStatuses.map((status) => {
          const shows = mockShows.filter((show) => show.status === status);
          return (
            <TabsContent key={status} value={status}>
              {shows.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                  {shows.map((show) => (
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

    