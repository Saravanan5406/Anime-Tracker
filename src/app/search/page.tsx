
'use client';

import { useSearchParams } from 'next/navigation';
import { mockShows } from '@/lib/data';
import { ShowCard } from '@/components/show-card';
import { Input } from '@/components/ui/input';
import { Search as SearchIcon } from 'lucide-react';
import { Suspense } from 'react';

function SearchPageComponent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const filteredShows = mockShows.filter((show) =>
    show.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="relative">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Search Results</h1>
        {query && <p className="text-muted-foreground">Showing results for: "{query}"</p>}
      </div>

      {filteredShows.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {filteredShows.map((show) => (
            <ShowCard key={show.id} show={show} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
          <h3 className="text-lg font-semibold text-muted-foreground">No shows found.</h3>
          <p className="text-sm text-muted-foreground">
            {query ? `We couldn't find any shows matching "${query}".` : 'Try searching for a show.'}
          </p>
        </div>
      )}
    </div>
  );
}


export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchPageComponent />
        </Suspense>
    )
}
