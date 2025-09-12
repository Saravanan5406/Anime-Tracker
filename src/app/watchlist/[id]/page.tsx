import { notFound } from 'next/navigation';
import Image from 'next/image';
import { mockShows } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlayCircle, Plus, Star } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function ShowDetailPage({ params }: { params: { id: string } }) {
  const show = mockShows.find((s) => s.id === params.id);

  if (!show) {
    notFound();
  }
  
  const progress = show.totalEpisodes > 0 ? (show.watchedEpisodes / show.totalEpisodes) * 100 : 0;

  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col md:flex-row gap-8 md:gap-12">
        <div className="w-full md:w-1/3 lg:w-1/4">
          <Image
            src={show.coverImage}
            alt={`Cover for ${show.title}`}
            width={300}
            height={450}
            className="w-full h-auto rounded-lg shadow-xl object-cover"
            data-ai-hint="show cover"
          />
        </div>
        <div className="w-full md:w-2/3 lg:w-3/4">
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
                        {show.watchedEpisodes} / {show.totalEpisodes > 0 ? show.totalEpisodes : '?'}
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add to Watchlist
                </Button>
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
      </div>
    </div>
  );
}
