
'use client';

import { useState, useEffect } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { mockShows } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlayCircle, Plus, Star } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { EpisodeItem } from '@/components/episode-item';
import type { Show, Season, Episode } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const WATCHLIST_KEY = 'user-watchlist-shows';

export default function ShowDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  
  const [show, setShow] = useState<Show | undefined>(undefined);
  const [allShows, setAllShows] = useState<Show[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // On component mount, check if there's a watchlist in localStorage
    const storedShowsString = localStorage.getItem(WATCHLIST_KEY);
    let storedShows: Show[] = storedShowsString ? JSON.parse(storedShowsString) : [];

    // Create a map of the latest shows from mockData for easy lookup
    const mockShowsMap = new Map(mockShows.map(s => [s.id, s]));

    let showsToStore: Show[];

    // If there's stored data, merge it with the latest mock data
    if (storedShows.length > 0) {
        // Update stored shows with the latest info from mockShows (like new images, synopsis, etc.)
        // while preserving user-specific data like 'status' and episode 'watched' state.
        const mergedShows = storedShows.map(storedShow => {
            const latestShowData = mockShowsMap.get(storedShow.id);
            if (latestShowData) {
                // Merge seasons and episodes to preserve 'watched' status
                const mergedSeasons = latestShowData.seasons.map(latestSeason => {
                    const storedSeason = storedShow.seasons.find(ss => ss.seasonNumber === latestSeason.seasonNumber);
                    if (storedSeason) {
                        const mergedEpisodes = latestSeason.episodes.map(latestEpisode => {
                            const storedEpisode = storedSeason.episodes.find(se => se.episodeNumber === latestEpisode.episodeNumber);
                            return { ...latestEpisode, watched: storedEpisode?.watched || false };
                        });
                        return { ...latestSeason, episodes: mergedEpisodes };
                    }
                    return latestSeason; // New season in mock data
                });
                return { ...latestShowData, status: storedShow.status, seasons: mergedSeasons };
            }
            return storedShow; // Should not happen if mockShows is comprehensive
        });

        // Add any brand new shows from mockShows that aren't in storage at all
        mockShows.forEach(mockShow => {
            if (!mergedShows.some(s => s.id === mockShow.id)) {
                mergedShows.push(mockShow);
            }
        });
        showsToStore = mergedShows;
    } else {
        // If no storage, use mockShows directly
        showsToStore = mockShows;
    }

    // Save the potentially updated list back to storage
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(showsToStore));
    
    setAllShows(showsToStore);
    const foundShow = showsToStore.find((s: Show) => s.id === id);
    setShow(foundShow);
  }, [id]);
  
  if (!show) {
    // This will render a loading state until the useEffect hook populates the show
    return <div className="container mx-auto py-8 text-center">Loading show details...</div>;
  }
  
  const updateShowInStorage = (updatedShow: Show) => {
      const newShows = allShows.map(s => s.id === updatedShow.id ? updatedShow : s);
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(newShows));
      setAllShows(newShows);
      setShow(updatedShow);
  };


  const handleEpisodeToggle = (seasonNumber: number, episodeNumber: number, watched: boolean) => {
     if (!show) return;

      const newSeasons = show.seasons.map(season => {
        if (season.seasonNumber === seasonNumber) {
          const newEpisodes = season.episodes.map(episode => {
            if (episode.episodeNumber === episodeNumber) {
              return { ...episode, watched };
            }
            return episode;
          });
          return { ...season, episodes: newEpisodes };
        }
        return season;
      });

      const updatedShow = { ...show, seasons: newSeasons };
      updateShowInStorage(updatedShow);
  };
  
  const handleAddToWatchlist = () => {
    if (!show) return;
    const updatedShow = { ...show, status: 'Watching' as const };
    updateShowInStorage(updatedShow);
    toast({
      title: 'Added to Watchlist!',
      description: `"${show.title}" is now in your 'Watching' list.`,
    });
  };


  const totalEpisodes = show.seasons.reduce((acc, season) => acc + season.episodes.length, 0);
  const watchedEpisodes = show.seasons.reduce((acc, season) => acc + season.episodes.filter(e => e.watched).length, 0);
  const progress = totalEpisodes > 0 ? (watchedEpisodes / totalEpisodes) * 100 : 0;

  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-4 lg:col-span-3">
          <Image
            src={show.coverImage}
            alt={`Cover for ${show.title}`}
            width={300}
            height={450}
            className="w-full h-auto rounded-lg shadow-xl object-cover"
            data-ai-hint="show cover"
          />
        </div>
        <div className="md:col-span-8 lg:col-span-9">
          <div className="flex flex-col gap-4">
            <Badge variant={show.type === 'Anime' ? 'default' : 'secondary'} className="w-fit">
              {show.type}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight font-headline">{show.title}</h1>
            <div className="flex items-center gap-4 text-muted-foreground">
                <span>{show.releaseYear}</span>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span>{show.rating ? `${show.rating}/10` : 'N/A'}</span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                {show.genre.map((g) => (
                    <Badge key={g} variant="outline">{g}</Badge>
                ))}
            </div>

            <div className="mt-4">
                <h2 className="text-lg font-semibold">Synopsis</h2>
                <p className="text-muted-foreground mt-2 leading-relaxed">
                    {show.synopsis || 'No synopsis available.'}
                </p>
            </div>
            
            <div className="mt-6">
                <h3 className="text-md font-semibold">Progress</h3>
                <div className="flex items-center gap-4 mt-2">
                    <Progress value={progress} className="h-2 w-full" />
                    <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                        {watchedEpisodes} / {totalEpisodes > 0 ? totalEpisodes : '?'}
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
                 {show.status === 'Plan to Watch' && (
                    <Button onClick={handleAddToWatchlist}>
                      <Plus className="mr-2 h-4 w-4" /> Add to Watchlist
                    </Button>
                  )}
                {show.streamingLink && (
                    <Button asChild variant="secondary">
                        <a href={show.streamingLink} target="_blank" rel="noopener noreferrer">
                            <PlayCircle className="mr-2 h-4 w-4" /> Watch Now
                        </a>
                    </Button>
                )}
            </div>
          </div>
        </div>
        <div className="md:col-span-12 mt-8">
            <h2 className="text-2xl font-bold mb-4">Seasons & Episodes</h2>
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                {show.seasons.map(season => (
                    <AccordionItem value={`item-${season.seasonNumber}`} key={season.seasonNumber}>
                        <AccordionTrigger>Season {season.seasonNumber}</AccordionTrigger>
                        <AccordionContent>
                            <div className="flex flex-col gap-2">
                                {season.episodes.map(episode => (
                                    <EpisodeItem 
                                        key={episode.episodeNumber}
                                        seasonNumber={season.seasonNumber}
                                        episode={episode}
                                        onToggle={handleEpisodeToggle}
                                    />
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </div>
    </div>
  );
}
