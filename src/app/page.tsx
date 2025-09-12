
import Image from 'next/image';
import Link from 'next/link';
import { mockShows } from '@/lib/data';
import { ShowCard } from '@/components/show-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle } from 'lucide-react';

export default function HomePage() {
  const animes = mockShows.filter((show) => show.type === 'Anime');
  const featuredAnime = animes.find(anime => anime.id === '1') || animes[0];
  const trendingAnimes = animes.filter(
    (show) => show.status === 'Watching' && show.id !== featuredAnime.id
  );
  const newReleases = animes.filter(
    (show) => show.releaseYear >= 2023 && show.id !== featuredAnime.id
  );

  return (
    <div className="space-y-8 md:space-y-12">
      {/* Hero Section */}
      {featuredAnime && (
        <section className="relative w-full h-[40vh] md:h-[60vh] rounded-xl overflow-hidden">
          <Image
            src="https://picsum.photos/seed/cyber-bg/1200/800"
            alt={`Background for ${featuredAnime.title}`}
            fill
            className="object-cover"
            data-ai-hint="sci-fi character"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
          <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
            <div className="max-w-md text-white">
              <h1 className="text-3xl md:text-5xl font-bold font-headline text-foreground">
                {featuredAnime.title}
              </h1>
              <p className="mt-2 md:mt-4 text-sm md:text-base text-foreground/80 line-clamp-3">
                {featuredAnime.synopsis}
              </p>
              <div className="flex gap-3 mt-4">
                <Button asChild>
                  <Link href={`/watchlist/${featuredAnime.id}`}>
                    <PlayCircle className="mr-2" />
                    Watch Now
                  </Link>
                </Button>
                <Button variant="secondary" asChild>
                  <Link href={`/watchlist/${featuredAnime.id}`}>
                    More Info
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}
      
      {/* Trending Now Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold font-headline">Trending Now</h2>
           <Button variant="link" asChild>
              <Link href="/watchlist">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
        </div>
        <Carousel opts={{ align: 'start', dragFree: true }}>
          <CarouselContent className="-ml-4">
            {trendingAnimes.map((show) => (
              <CarouselItem key={show.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-4">
                <ShowCard show={show} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </section>

      {/* New Releases Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold font-headline">New Releases</h2>
           <Button variant="link" asChild>
              <Link href="/watchlist">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
        </div>
        <Carousel opts={{ align: 'start', dragFree: true }}>
          <CarouselContent className="-ml-4">
            {newReleases.map((show) => (
              <CarouselItem key={show.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-4">
                <ShowCard show={show} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </section>
    </div>
  );
}
