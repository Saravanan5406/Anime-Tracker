
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#111722] text-white">
       <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCOs3y5pRmFIkmpcFPErz-B9-4AY3qIRpzFLMcln3ollUPIN9p1W4OSSCiDJ4AGt2enJeC8zthFuH5Ci-vO3r6Nt1ef9RCwwYYazKRoDzBKD363N7Omu79xHKSXVMsebYqnQNyMoruYn5I5RjYiYYLUw9wwqkOvN9pBLJCAAWttMCXjuhXN_fIF7vl-2aJgIUBFpnG-cr54fGsrNdM7PM9nLcWxEhMg6A6dzfCMPz06dagqQcbj8xlIaYQGgTUPMEIoPcuG0mgUylE")' }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>

      <header className="relative z-10 p-4 flex justify-between items-center">
        <Logo />
        <Button asChild variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
          <Link href="/login">Sign In</Link>
        </Button>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center p-4 text-center">
        <div className="container mx-auto flex flex-col items-center gap-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Your Ultimate Anime &amp; TV Series Hub
          </h1>
          <p className="max-w-2xl text-lg text-gray-200 md:text-xl">
            Track your favorite shows, discover new ones, and join a community of enthusiasts.
          </p>
          <Button asChild size="lg" className="mt-8 bg-blue-600 hover:bg-blue-700 text-white transition-transform duration-300 hover:scale-105 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg">
            <Link href="/home">
              Start Tracking Now
            </Link>
          </Button>
        </div>
      </main>

       <footer className="relative z-10 p-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} TrackVerse. All rights reserved.
      </footer>
    </div>
  );
}
