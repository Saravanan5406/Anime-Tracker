
import Link from 'next/link';

export default function WelcomePage() {
  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden text-white"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCOs3y5pRmFIkmpcFPErz-B9-4AY3qIRpzFLMcln3ollUPIN9p1W4OSSCiDJ4AGt2enJeC8zthFuH5Ci-vO3r6Nt1ef9RCwwYYazKRoDzBKD363N7Omu79xHKSXVMsebYqnQNyMoruYn5I5RjYiYYLUw9wwqkOvN9pBLJCAAWttMCXjuhXN_fIF7vl-2aJgIUBFpnG-cr54fGsrNdM7PM9nLcWxEhMg6A6dzfCMPz06dagqQcbj8xlIaYQGgTUPMEIoPcuG0mgUylE")',
        }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 text-center">
        <div className="container mx-auto flex flex-col items-center gap-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Your Ultimate Anime &amp; TV Series Hub
          </h1>
          <p className="max-w-2xl text-lg text-gray-200 md:text-xl">
            Track your favorite shows, discover new ones, and join a community of enthusiasts.
          </p>
          <Link href="/watchlist">
            <button className="flex items-center justify-center rounded-lg bg-blue-600 px-8 py-3 text-base font-bold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800">
              Start Tracking Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
