
"use client";

import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import type { Show } from '@/lib/types';
import { PlayCircle } from 'lucide-react';

interface ShowCardProps {
  show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
  const totalEpisodes = show.seasons.reduce((acc, season) => acc + season.episodes.length, 0);
  const watchedEpisodes = show.seasons.reduce((acc, season) => acc + season.episodes.filter(e => e.watched).length, 0);
  const progress = totalEpisodes > 0 ? (watchedEpisodes / totalEpisodes) * 100 : 0;

  return (
    <Card className="group overflow-hidden transition-all h-full hover:shadow-lg hover:-translate-y-1 cursor-pointer">
      <CardHeader className="p-0 relative">
        <Link href={`/watchlist/${show.id}`} className="block">
          <Image
            src={show.coverImage}
            alt={`Cover for ${show.title}`}
            width={300}
            height={450}
            data-ai-hint="show cover"
            className="w-full object-cover aspect-[2/3] transition-transform group-hover:scale-105"
          />
        </Link>
        {show.streamingLink && (
          <a
            href={show.streamingLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute top-2 right-2 h-10 w-10 rounded-full bg-black/50 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent/80 hover:text-accent-foreground flex items-center justify-center"
          >
            <PlayCircle className="h-6 w-6" />
            <span className="sr-only">Watch now</span>
          </a>
        )}
      </CardHeader>
      <CardContent className="p-4 space-y-2">
        <CardTitle className="text-base font-bold leading-tight truncate">
          <Link href={`/watchlist/${show.id}`} className="hover:underline">
            {show.title}
          </Link>
        </CardTitle>
        <div className="text-xs text-muted-foreground">
          {watchedEpisodes} / {totalEpisodes > 0 ? totalEpisodes : '?'} episodes
        </div>
        <Progress value={progress} className="h-2" />
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Badge variant={show.type === 'Anime' ? 'default' : 'secondary'}>
          {show.type}
        </Badge>
      </CardFooter>
    </Card>
  );
}

