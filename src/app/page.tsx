import Link from 'next/link';

export default function WelcomePage() {
  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-[#111722] dark group/design-root overflow-x-hidden"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#243047] px-10 py-4">
          <div className="flex items-center gap-4 text-white">
            <svg
              className="h-8 w-8 text-[#0a255c]"
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_6_543)">
                <path
                  d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z"
                  fill="currentColor"
                ></path>
                <path
                  clipRule="evenodd"
                  d="M7.24189 26.4066C7.31369 26.4411 7.64204 26.5637 8.52504 26.3738C9.59462 26.1438 11.0343 25.5311 12.7183 24.4963C14.7583 23.2426 17.0256 21.4503 19.238 19.238C21.4503 17.0256 23.2426 14.7583 24.4963 12.7183C25.5311 11.0343 26.1438 9.59463 26.3738 8.52504C26.5637 7.64204 26.4411 7.31369 26.4066 7.24189C26.345 7.21246 26.143 7.14535 25.6664 7.1918C24.9745 7.25925 23.9954 7.5498 22.7699 8.14278C20.3369 9.32007 17.3369 11.4915 14.4142 14.4142C11.4915 17.3369 9.32007 20.3369 8.14278 22.7699C7.5498 23.9954 7.25925 24.9745 7.1918 25.6664C7.14534 26.143 7.21246 26.345 7.24189 26.4066ZM29.9001 10.7285C29.4519 12.0322 28.7617 13.4172 27.9042 14.8126C26.465 17.1544 24.4686 19.6641 22.0664 22.0664C19.6641 24.4686 17.1544 26.465 14.8126 27.9042C13.4172 28.7617 12.0322 29.4519 10.7285 29.9001L21.5754 40.747C21.6001 40.7606 21.8995 40.931 22.8729 40.7217C23.9424 40.4916 25.3821 39.879 27.0661 38.8441C29.1062 37.5904 31.3734 35.7982 33.5858 33.5858C35.7982 31.3734 37.5904 29.1062 38.8441 27.0661C39.879 25.3821 40.4916 23.9425 40.7216 22.8729C40.931 21.8995 40.7606 21.6001 40.747 21.5754L29.9001 10.7285ZM29.2403 4.41187L43.5881 18.7597C44.9757 20.1473 44.9743 22.1235 44.6322 23.7139C44.2714 25.3919 43.4158 27.2666 42.252 29.1604C40.8128 31.5022 38.8165 34.012 36.4142 36.4142C34.012 38.8165 31.5022 40.8128 29.1604 42.252C27.2666 43.4158 25.3919 44.2714 23.7139 44.6322C22.1235 44.9743 20.1473 44.9757 18.7597 43.5881L4.41187 29.2403C3.29027 28.1187 3.08209 26.5973 3.21067 25.2783C3.34099 23.9415 3.8369 22.4852 4.54214 21.0277C5.96129 18.0948 8.43335 14.7382 11.5858 11.5858C14.7382 8.43335 18.0948 5.9613 21.0277 4.54214C22.4852 3.8369 23.9415 3.34099 25.2783 3.21067C26.5973 3.08209 28.1187 3.29028 29.2403 4.41187Z"
                  fill="currentColor"
                  fillRule="evenodd"
                ></path>
              </g>
              <defs>
                <clipPath id="clip0_6_543">
                  <rect fill="white" height="48" width="48"></rect>
                </clipPath>
              </defs>
            </svg>
            <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">SeriesTracker</h2>
          </div>
          <div className="flex flex-1 justify-end gap-6">
            <nav className="flex items-center gap-8">
              <Link
                className="text-white/80 hover:text-white transition-colors text-base font-medium leading-normal"
                href="/"
              >
                Home
              </Link>
              <Link
                className="text-white/80 hover:text-white transition-colors text-base font-medium leading-normal"
                href="/watchlist"
              >
                Browse
              </Link>
              <Link
                className="text-white/80 hover:text-white transition-colors text-base font-medium leading-normal"
                href="#"
              >
                Lists
              </Link>
              <Link
                className="text-white/80 hover:text-white transition-colors text-base font-medium leading-normal"
                href="#"
              >
                Forums
              </Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/login" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-[#0a255c] hover:bg-[#081e49] transition-colors text-white text-base font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Log In</span>
              </Link>
              <Link href="/signup" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-[#243047] hover:bg-[#1f293b] transition-colors text-white text-base font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Sign Up</span>
              </Link>
            </div>
          </div>
        </header>
        <main className="flex flex-1 flex-col items-center">
          <section className="relative w-full">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBIkp745M1-WPK2TojQLKjotEVNs67P18cEU74WTdhhkNYi_fMRvH1-uadHkM9pLwstAR3Cw_1Pdvzi7VbOVDDqLrquHBnbrXkR2ZDilCx88M4_JNbHo1E8kHsFtEsg0kkQ8M4ggrx5OmjKI9n6dACuAgZfu52j8rRqp5UE8JtIbdCmFsY1srTvXxOP-3DTX1EMahVXmJqwmqJolyvbXfOG0JZTZUUyhxI0tB2Tm1u3Z62vvHjOnFYVHDQ7YEYVpH_aINwhQryJSwo")',
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60"></div>
            <div className="relative px-10 py-40">
              <div className="mx-auto max-w-4xl text-center">
                <div className="flex flex-col gap-6">
                  <h1 className="text-white text-5xl font-black leading-tight tracking-[-0.033em] md:text-6xl">
                    Track, Discover, and Connect with Your Favorite Anime & TV Series
                  </h1>
                  <p className="text-white/90 text-lg font-normal leading-normal md:text-xl">
                    Join a community of enthusiasts to explore new shows, manage your watchlists, and discuss your
                    favorite moments.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center mt-4">
                    <Link href="/signup" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-[#0a255c] hover:bg-[#081e49] transition-colors text-white text-lg font-bold leading-normal tracking-[0.015em]">
                      <span className="truncate">Get Started</span>
                    </Link>
                    <Link href="/watchlist" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-[#243047] hover:bg-[#1f293b] transition-colors text-white text-lg font-bold leading-normal tracking-[0.015em]">
                      <span className="truncate">Browse Series</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="w-full max-w-7xl px-10 py-20">
            <div className="flex flex-col gap-12">
              <div className="text-center">
                <h2 className="text-white text-4xl font-bold leading-tight tracking-[-0.033em] md:text-5xl">
                  Key Features
                </h2>
                <p className="text-white/80 text-lg font-normal leading-normal mt-4 max-w-3xl mx-auto">
                  Explore the core functionalities that make SeriesTracker the ultimate companion for anime and TV
                  series enthusiasts.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="flex flex-col gap-4 rounded-xl border border-[#344465] bg-[#1a2232] p-6 text-center items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0a255c]/20 text-[#60a5fa]">
                    <span className="material-symbols-outlined text-4xl">movie</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-xl font-bold leading-tight">Comprehensive Tracking</h3>
                    <p className="text-[#93a5c8] text-base font-normal leading-normal">
                      Easily track your progress across thousands of anime and TV series, marking episodes as
                      watched and managing your viewing history.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 rounded-xl border border-[#344465] bg-[#1a2232] p-6 text-center items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0a255c]/20 text-[#60a5fa]">
                    <span className="material-symbols-outlined text-4xl">bookmark</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-xl font-bold leading-tight">Personalized Watchlists</h3>
                    <p className="text-[#93a5c8] text-base font-normal leading-normal">
                      Create and customize watchlists to organize your viewing plans, whether it's a 'Must-Watch'
                      list or a 'Currently Watching' queue.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 rounded-xl border border-[#344465] bg-[#1a2232] p-6 text-center items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0a255c]/20 text-[#60a5fa]">
                    <span className="material-symbols-outlined text-4xl">groups</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-xl font-bold leading-tight">Community Engagement</h3>
                    <p className="text-[#93a5c8] text-base font-normal leading-normal">
                      Connect with fellow fans through forums, clubs, and discussions, sharing your thoughts and
                      recommendations.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 rounded-xl border border-[#344465] bg-[#1a2232] p-6 text-center items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0a255c]/20 text-[#60a5fa]">
                    <span className="material-symbols-outlined text-4xl">chat_bubble</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-xl font-bold leading-tight">Real-Time Discussions</h3>
                    <p className="text-[#93a5c8] text-base font-normal leading-normal">
                      Participate in live discussions about episodes as they air, or join ongoing conversations
                      about your favorite shows.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="w-full max-w-7xl px-10 py-20 bg-[#1a2232] rounded-2xl">
            <div className="flex flex-col gap-12">
              <div className="text-center">
                <h2 className="text-white text-4xl font-bold leading-tight tracking-[-0.033em] md:text-5xl">
                  Community Showcase
                </h2>
                <p className="text-white/80 text-lg font-normal leading-normal mt-4 max-w-3xl mx-auto">
                  See how our community thrives through shared experiences, creative expressions, and active
                  participation.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="flex flex-col gap-4 group">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl overflow-hidden transform group-hover:scale-105 transition-transform duration-300"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDvig5VDnMtpuLs19S3XopiTZU5OmoZzQYMhcYASTwFzNYnIa9e73DU8fqdjMjmoqorQOZxHeKhKnlFLlAIBGqXpIN0Z5ZmfoQlV6nYpafkwhH2wW0kVv96VVbW94lAhd58uouh8HRejJd1c4BAhSKtqhpTtiUMC6rCDC7YvjuwKJ1zN_8CrzsLTnWps5YOVvcN5TJCh7GTR0nn0IpEPq8o3y1LYAGP-fdmxC9rK4uJ0qnz9gSiafXl27hMO6vApIKd_NS2j9rCAjc")',
                    }}
                  ></div>
                  <div>
                    <h3 className="text-white text-xl font-medium leading-normal">Active Clubs</h3>
                    <p className="text-[#93a5c8] text-base font-normal leading-normal mt-1">
                      Join or create clubs centered around specific genres, shows, or characters, fostering deeper
                      connections with like-minded fans.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 group">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl overflow-hidden transform group-hover:scale-105 transition-transform duration-300"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCFukQeebbJEAUm48qbtnJLVyR1i7Ywd7eg81eY2uBOqiM3usC-hhwUVd86KaTFx_8dCkDYTqE59v4mjcLaYrH0HyzrZFqQROrn0v3FfVO2DElPiYlnXQo0NThNv22u3eEi6-GD9Ihc9Xql-A09cgXdBOR3B_pIr3LiyRckTj6Lr6tQxPxvHKr5DO7i39q2yc9NmZqLgCgjbkKOeF991Qt-uWpJ6hwQV2_odzX0DZNz8Xt9oZCg2vLWCxujSad4iR0rFAEjvreVAus")',
                    }}
                  ></div>
                  <div>
                    <h3 className="text-white text-xl font-medium leading-normal">Fan Art Gallery</h3>
                    <p className="text-[#93a5c8] text-base font-normal leading-normal mt-1">
                      Showcase your artistic talents or browse fan-created artwork inspired by your favorite anime
                      and TV series.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 group">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl overflow-hidden transform group-hover:scale-105 transition-transform duration-300"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDilnetUH_AE6uxQp6Uy5iTVk6ync00Sn1JqUVzttvi-LwwWSzSyu7JgjXmsZQoMI79781bTaxKncxCqjBVF7Yoo3AqwDqTtGsjJ70S2mQ6GRDDxKNNRemkkGIo4tpaAZchUJs8Kv9iVIqWH4zsjeU_GF6FPX_pxUbjCFWS8GII4T48Q2gEDaMWapDLYDxMc4Bq1KeNtUC3omhe7xuzvdy0dMndSQU8QrjYWNeBAfHJNJ1eOn21MNWhMTUthgkv-S10VeSdpR197pU")',
                    }}
                  ></div>
                  <div>
                    <h3 className="text-white text-xl font-medium leading-normal">Events & Conventions</h3>
                    <p className="text-[#93a5c8] text-base font-normal leading-normal mt-1">
                      Stay updated on upcoming events, conventions, and meetups, both online and in-person, to
                      connect with the community.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 group">
                  <div
                    className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl overflow-hidden transform group-hover:scale-105 transition-transform duration-300"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDRZwlTW9VDjeLpVQFxR1la6cR4xSQsEK38_Kcv1GES_TiH95Rmb52lgWOryFSrgP0Rn6auDdj4OcXmo2rwa383mTE2sXZ3stWeaVWkZ24wnWiCSpCZtby5oN2uKdiOnqEia7-lQhzUOkqyN4rPWDB2U8Z8_A_4u2bH4j3tQaXwduq2tSr7CdfuDoQIusEKtM6381BAUr2uZXR6BaiSx53D2422l6MqraoVixZSFxCS73lGUmgkmS9NAvszeflc3PkK0tV58-wBeDU")',
                    }}
                  ></div>
                  <div>
                    <h3 className="text-white text-xl font-medium leading-normal">Cosplay Spotlight</h3>
                    <p className="text-[#93a5c8] text-base font-normal leading-normal mt-1">
                      Discover and celebrate the creativity of cosplayers who bring their favorite characters to
                      life.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="w-full max-w-7xl px-10 py-20">
            <div className="flex flex-col items-center gap-8 text-center">
              <h2 className="text-white text-4xl font-bold leading-tight tracking-[-0.033em] md:text-5xl">
                Ready to Dive In?
              </h2>
              <p className="text-white/80 text-lg font-normal leading-normal max-w-3xl">
                Join SeriesTracker today and start your journey through the vast world of anime and TV series. Sign
                up now to unlock all features and become part of our vibrant community.
              </p>
              <div className="flex justify-center">
                <Link href="/signup" className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-[#0a255c] hover:bg-[#081e49] transition-colors text-white text-lg font-bold leading-normal tracking-[0.015em] grow">
                  <span className="truncate">Sign Up Now</span>
                </Link>
              </div>
            </div>
          </section>
        </main>
        <footer className="w-full border-t border-solid border-t-[#243047] py-10 px-10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between">
              <div className="flex items-center gap-4">
                <svg
                  className="h-8 w-8 text-[#0a255c]"
                  fill="none"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_6_543)">
                    <path
                      d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z"
                      fill="currentColor"
                    ></path>
                    <path
                      clipRule="evenodd"
                      d="M7.24189 26.4066C7.31369 26.4411 7.64204 26.5637 8.52504 26.3738C9.59462 26.1438 11.0343 25.5311 12.7183 24.4963C14.7583 23.2426 17.0256 21.4503 19.238 19.238C21.4503 17.0256 23.2426 14.7583 24.4963 12.7183C25.5311 11.0343 26.1438 9.59463 26.3738 8.52504C26.5637 7.64204 26.4411 7.31369 26.4066 7.24189C26.345 7.21246 26.143 7.14535 25.6664 7.1918C24.9745 7.25925 23.9954 7.5498 22.7699 8.14278C20.3369 9.32007 17.3369 11.4915 14.4142 14.4142C11.4915 17.3369 9.32007 20.3369 8.14278 22.7699C7.5498 23.9954 7.25925 24.9745 7.1918 25.6664C7.14534 26.143 7.21246 26.345 7.24189 26.4066ZM29.9001 10.7285C29.4519 12.0322 28.7617 13.4172 27.9042 14.8126C26.465 17.1544 24.4686 19.6641 22.0664 22.0664C19.6641 24.4686 17.1544 26.465 14.8126 27.9042C13.4172 28.7617 12.0322 29.4519 10.7285 29.9001L21.5754 40.747C21.6001 40.7606 21.8995 40.931 22.8729 40.7217C23.9424 40.4916 25.3821 39.879 27.0661 38.8441C29.1062 37.5904 31.3734 35.7982 33.5858 33.5858C35.7982 31.3734 37.5904 29.1062 38.8441 27.0661C39.879 25.3821 40.4916 23.9425 40.7216 22.8729C40.931 21.8995 40.7606 21.6001 40.747 21.5754L29.9001 10.7285ZM29.2403 4.41187L43.5881 18.7597C44.9757 20.1473 44.9743 22.1235 44.6322 23.7139C44.2714 25.3919 43.4158 27.2666 42.252 29.1604C40.8128 31.5022 38.8165 34.012 36.4142 36.4142C34.012 38.8165 31.5022 40.8128 29.1604 42.252C27.2666 43.4158 25.3919 44.2714 23.7139 44.6322C22.1235 44.9743 20.1473 44.9757 18.7597 43.5881L4.41187 29.2403C3.29027 28.1187 3.08209 26.5973 3.21067 25.2783C3.34099 23.9415 3.8369 22.4852 4.54214 21.0277C5.96129 18.0948 8.43335 14.7382 11.5858 11.5858C14.7382 8.43335 18.0948 5.9613 21.0277 4.54214C22.4852 3.8369 23.9415 3.34099 25.2783 3.21067C26.5973 3.08209 28.1187 3.29028 29.2403 4.41187Z"
                      fill="currentColor"
                      fillRule="evenodd"
                    ></path>
                  </g>
                </svg>
                <p className="text-[#93a5c8] text-base font-normal leading-normal">@2024 SeriesTracker. All rights reserved.</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-6">
                <a className="text-[#93a5c8] hover:text-white transition-colors text-base font-normal leading-normal" href="#">
                  About
                </a>
                <a className="text-[#93a5c8] hover:text-white transition-colors text-base font-normal leading-normal" href="#">
                  Contact
                </a>
                <a className="text-[#93a5c8] hover:text-white transition-colors text-base font-normal leading-normal" href="#">
                  Terms of Service
                </a>
                <a className="text-[#93a5c8] hover:text-white transition-colors text-base font-normal leading-normal" href="#">
                  Privacy Policy
                </a>
              </div>
              <div className="flex justify-center gap-6">
                <a className="text-[#93a5c8] hover:text-white transition-colors" href="#">
                  <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                    <path d="M247.39,68.94A8,8,0,0,0,240,64H209.57A48.66,48.66,0,0,0,168.1,40a46.91,46.91,0,0,0-33.75,13.7A47.9,47.9,0,0,0,120,88v6.09C79.74,83.47,46.81,50.72,46.46,50.37a8,8,0,0,0-13.65,4.92c-4.31,47.79,9.57,79.77,22,98.18a110.93,110.93,0,0,0,21.88,24.2c-15.23,17.53-39.21,26.74-39.47,26.84a8,8,0,0,0-3.85,11.93c.75,1.12,3.75,5.05,11.08,8.72C53.51,229.7,65.48,232,80,232c70.67,0,129.72-54.42,135.75-124.44l29.91-29.9A8,8,0,0,0,247.39,68.94Zm-45,29.41a8,8,0,0,0-2.32,5.14C196,166.58,143.28,216,80,216c-10.56,0-18-1.4-23.22-3.08,11.51-6.25,27.56-17,37.88-32.48A8,8,0,0,0,92,169.08c-.47-.27-43.91-26.34-44-96,16,13,45.25,33.17,78.67,38.79A8,8,0,0,0,136,104V88a32,32,0,0,1,9.6-22.92A30.94,30.94,0,0,1,167.9,56c12.66.16,24.49,7.88,29.44,19.21A8,8,0,0,0,204.67,80h16Z"></path>
                  </svg>
                </a>
                <a className="text-[#93a5c8] hover:text-white transition-colors" href="#">
                  <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                    <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path>
                  </svg>
                </a>
                <a className="text-[#93a5c8] hover:text-white transition-colors" href="#">
                  <svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" xmlns="http://www.w3.org/2000/svg">
                    <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
