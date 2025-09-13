
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import type { Show } from '@/lib/types';
import { ArrowLeft, PlusCircle, Search } from 'lucide-react';
import Link from 'next/link';
import { mockShows } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

const WATCHLIST_KEY = 'user-watchlist-shows';

export default function AddShowPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [allShows, setAllShows] = useState<Show[]>(mockShows);
  const [userShows, setUserShows] = useState<Show[]>([]);

  useEffect(() => {
    const storedShowsString = localStorage.getItem(WATCHLIST_KEY);
    if (storedShowsString) {
      setUserShows(JSON.parse(storedShowsString));
    } else {
      setUserShows(mockShows); // Init with mock if none in storage
    }
  }, []);

  const filteredShows = searchQuery.length > 1
    ? allShows.filter(show =>
        show.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleAddShow = (showToAdd: Show) => {
    // Check if the show is already in the user's watchlist
    if (userShows.some(s => s.id === showToAdd.id)) {
        toast({
            title: 'Already in Watchlist',
            description: `"${showToAdd.title}" is already in your watchlist.`,
            variant: 'default',
        });
        return;
    }

    const updatedShow = { ...showToAdd, status: 'Plan to Watch' as const };
    const updatedShows = [updatedShow, ...userShows];
    
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updatedShows));
    setUserShows(updatedShows);

    toast({
      title: 'Show Added!',
      description: `"${showToAdd.title}" has been added to your 'Plan to Watch' list.`,
    });
    
    router.push('/watchlist');
  };

  return (
    <div className="container mx-auto max-w-4xl space-y-8 py-8">
      <div>
        <Button asChild variant="ghost">
          <Link href="/watchlist">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Watchlist
          </Link>
        </Button>
      </div>

      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Find a Show to Add</h1>
        <p className="text-muted-foreground mt-2">
          Search our library to find and add new shows to your watchlist.
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for an anime or TV series..."
          className="w-full pl-10 pr-4 py-2 text-base"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div>
        {searchQuery.length > 1 ? (
            filteredShows.length > 0 ? (
                 <div className="space-y-4">
                    {filteredShows.map(show => (
                        <Card key={show.id}>
                            <CardContent className="flex items-center gap-4 p-4">
                                <Image 
                                    src={show.coverImage}
                                    alt={show.title}
                                    width={60}
                                    height={90}
                                    className="rounded-md object-cover"
                                />
                                <div className="flex-grow">
                                    <h3 className="font-semibold">{show.title}</h3>
                                    <p className="text-sm text-muted-foreground">{show.releaseYear} • {show.type}</p>
                                </div>
                                <Button size="sm" onClick={() => handleAddShow(show)}>
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    Add to Watchlist
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="text-center text-muted-foreground py-10">
                    <p>No results found for "{searchQuery}".</p>
                </div>
            )
        ) : (
             <div className="text-center text-muted-foreground py-10">
                <p>Start typing to search for a show.</p>
            </div>
        )}
      </div>
    </div>
  );
}
