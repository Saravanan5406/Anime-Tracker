
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Show, WatchlistStatus } from '@/lib/types';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const WATCHLIST_KEY = 'user-watchlist-shows';

export default function AddShowPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'Anime' | 'TV Show'>('Anime');
  const [releaseYear, setReleaseYear] = useState<number | ''>('');
  const [coverImage, setCoverImage] = useState('');
  const [genres, setGenres] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [status, setStatus] = useState<WatchlistStatus>('Plan to Watch');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !releaseYear) {
        toast({
            title: 'Missing Information',
            description: 'Please fill out at least the title and release year.',
            variant: 'destructive',
        });
        return;
    }

    const storedShowsString = localStorage.getItem(WATCHLIST_KEY);
    const storedShows = storedShowsString ? JSON.parse(storedShowsString) as Show[] : [];

    const newShow: Show = {
      id: `custom-${Date.now()}`,
      title,
      type,
      releaseYear: Number(releaseYear),
      coverImage: coverImage.trim() || `https://picsum.photos/seed/${Date.now()}/300/450`,
      genre: genres.split(',').map(g => g.trim()).filter(g => g),
      synopsis: synopsis.trim(),
      status,
      seasons: [{ seasonNumber: 1, episodes: [] }], // Start with one empty season
    };

    const updatedShows = [newShow, ...storedShows];
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updatedShows));

    toast({
      title: 'Show Added!',
      description: `"${title}" has been successfully added to your watchlist.`,
    });

    router.push('/watchlist');
  };

  return (
    <div className="container mx-auto max-w-2xl space-y-8 py-8">
      <div>
        <Button asChild variant="ghost">
          <Link href="/watchlist">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Watchlist
          </Link>
        </Button>
      </div>

      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Add a New Show</h1>
        <p className="text-muted-foreground mt-2">
          Manually add any anime or TV show to your personal watchlist.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Enter Show Details</CardTitle>
            <CardDescription>
              Provide the information for the show you want to track.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input id="title" placeholder="e.g., 'My Awesome Anime'" required value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="releaseYear">Release Year *</Label>
                    <Input id="releaseYear" type="number" placeholder="e.g., 2024" required value={releaseYear} onChange={(e) => setReleaseYear(Number(e.target.value))} />
                </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <Select value={type} onValueChange={(value: 'Anime' | 'TV Show') => setType(value)}>
                        <SelectTrigger id="type"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Anime">Anime</SelectItem>
                            <SelectItem value="TV Show">TV Show</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="status">Watchlist Status</Label>
                    <Select value={status} onValueChange={(value: WatchlistStatus) => setStatus(value)}>
                        <SelectTrigger id="status"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Plan to Watch">Plan to Watch</SelectItem>
                            <SelectItem value="Watching">Watching</SelectItem>
                            <SelectItem value="On Hold">On Hold</SelectItem>
                            <SelectItem value="Dropped">Dropped</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="coverImage">Cover Image URL</Label>
              <Input id="coverImage" placeholder="https://example.com/image.jpg" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} />
              <p className="text-xs text-muted-foreground">If left blank, a random placeholder will be used.</p>
            </div>
             <div className="space-y-2">
                <Label htmlFor="genres">Genres</Label>
                <Input id="genres" placeholder="e.g., Action, Sci-Fi, Comedy" value={genres} onChange={(e) => setGenres(e.target.value)} />
                <p className="text-xs text-muted-foreground">Separate genres with a comma.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="synopsis">Synopsis</Label>
              <Textarea id="synopsis" placeholder="A brief summary of the show..." className="min-h-[120px]" value={synopsis} onChange={(e) => setSynopsis(e.target.value)} />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit">Add Show to Watchlist</Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
