
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="p-4 flex justify-between items-center">
        <Logo />
        <Button asChild variant="outline">
          <Link href="/login">Sign In</Link>
        </Button>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
            All Your Favorite Shows in One Place.
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            TrackVerse helps you organize and discover Anime and TV shows. Never lose track of what you’re watching again.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/home">
              Get Started <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
        <div className="relative w-full max-w-5xl mt-16">
           <Image
            src="https://picsum.photos/seed/landing-hero/1200/600"
            alt="Show collage"
            width={1200}
            height={600}
            className="rounded-lg shadow-2xl object-cover"
            data-ai-hint="movie collage"
          />
        </div>
      </main>
       <footer className="p-4 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} TrackVerse. All rights reserved.
      </footer>
    </div>
  );
}
