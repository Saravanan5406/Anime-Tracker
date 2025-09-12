
import type { Show } from './types';

export const mockShows: Show[] = [
  {
    id: '1',
    title: 'Cyber-Odyssey',
    type: 'Anime',
    coverImage: 'https://picsum.photos/seed/1/300/450',
    status: 'Watching',
    genre: ['Sci-Fi', 'Action'],
    releaseYear: 2023,
    streamingLink: '#',
    synopsis: 'In a neon-lit future, a renegade hacker discovers a corporate conspiracy that threatens to unravel the fabric of society. He must navigate a dangerous world of cybernetically enhanced assassins and artificial intelligences to expose the truth.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
          ...Array.from({ length: 12 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: i < 6 })),
        ],
      },
      {
        seasonNumber: 2,
        episodes: [
          ...Array.from({ length: 12 }, (_, i) => ({ episodeNumber: i + 13, title: `Episode ${i + 13}`, watched: false })),
        ],
      },
    ],
  },
  {
    id: '2',
    title: "The Dragon's Heir",
    type: 'TV Show',
    coverImage: 'https://picsum.photos/seed/2/300/450',
    status: 'Completed',
    rating: 9,
    genre: ['Fantasy', 'Drama'],
    releaseYear: 2022,
    synopsis: 'A young princess, prophesied to be the last of her kind, must reclaim her throne from a usurper who wields dark magic. Her journey will test her courage, leadership, and the loyalty of her companions.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
          ...Array.from({ length: 8 }, (_, i) => ({ episodeNumber: i + 1, title: `Chapter ${i + 1}`, watched: true })),
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Café by the Sea',
    type: 'Anime',
    coverImage: 'https://picsum.photos/seed/3/300/450',
    status: 'On Hold',
    genre: ['Slice of Life', 'Romance'],
    releaseYear: 2024,
    synopsis: "Fleeing city life, a young woman takes over her grandmother's seaside cafe. Through her interactions with the quirky locals and a charming fisherman, she discovers a new sense of purpose and a chance at love.",
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
          ...Array.from({ length: 12 }, (_, i) => ({ episodeNumber: i + 1, title: `Cup ${i + 1}`, watched: i < 4 })),
        ],
      },
    ],
  },
  {
    id: '4',
    title: 'Shadow Detective',
    type: 'TV Show',
    coverImage: 'https://picsum.photos/seed/4/300/450',
    status: 'Dropped',
    genre: ['Crime', 'Thriller'],
    releaseYear: 2023,
    streamingLink: '#',
    synopsis: "A disgraced detective, haunted by a past case, is pulled into a new investigation that mirrors his old failures. He must confront his demons to solve a string of ritualistic murders in the city's underworld.",
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
          ...Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `Case File ${i + 1}`, watched: i < 2 })),
        ],
      },
    ],
  },
  {
    id: '5',
    title: 'Galactic Goofballs',
    type: 'Anime',
    coverImage: 'https://picsum.photos/seed/5/300/450',
    status: 'Plan to Watch',
    genre: ['Comedy', 'Sci-Fi'],
    releaseYear: 2021,
    synopsis: 'The misadventures of a bumbling crew of aliens on a broken-down starship as they try to complete mundane delivery jobs across the galaxy, with hilariously disastrous results.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 12 }, (_, i) => ({ episodeNumber: i + 1, title: `Job ${i + 1}`, watched: false })),
      },
    ],
  },
  {
    id: '9',
    title: 'Death Note',
    type: 'Anime',
    coverImage: 'https://picsum.photos/seed/9/300/450',
    status: 'Completed',
    rating: 9,
    genre: ['Mystery', 'Supernatural', 'Thriller', 'Psychological'],
    releaseYear: 2006,
    streamingLink: '#',
    synopsis: 'A high school student discovers a supernatural notebook that allows him to kill anyone whose name he writes in it. He decides to use it to rid the world of criminals, but his actions attract the attention of a brilliant detective known only as L.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 37 }, (_, i) => ({ episodeNumber: i + 1, title: `Page ${i + 1}`, watched: true })),
      },
    ],
  },
  {
    id: '10',
    title: 'Demon Slayer: Kimetsu no Yaiba',
    type: 'Anime',
    coverImage: 'https://picsum.photos/seed/demonslayer/300/450',
    status: 'Watching',
    rating: 9,
    genre: ['Action', 'Fantasy', 'Adventure', 'Dark Fantasy'],
    releaseYear: 2019,
    streamingLink: '#',
    synopsis: 'After his family is slaughtered by a demon, a young man named Tanjiro Kamado joins the Demon Slayer Corps to find a cure for his sister, who has been turned into a demon herself.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "Cruelty", watched: true },
            { episodeNumber: 2, title: "Trainer Sakonji Urokodaki", watched: true },
            { episodeNumber: 3, title: "Sabito and Makomo", watched: true },
            { episodeNumber: 4, title: "Final Selection", watched: true },
            { episodeNumber: 5, title: "My Own Steel", watched: true },
            { episodeNumber: 6, title: "Swordsman Accompanying a Demon", watched: true },
            { episodeNumber: 7, title: "Muzan Kibutsuji", watched: true },
            { episodeNumber: 8, title: "The Smell of Enchanting Blood", watched: true },
            { episodeNumber: 9, title: "Temari Demon and Arrow Demon", watched: true },
            { episodeNumber: 10, title: "Together Forever", watched: true },
            { episodeNumber: 11, title: "Tsuzumi Mansion", watched: true },
            { episodeNumber: 12, title: "The Boar Bares its Fangs, Zenitsu Sleeps", watched: true },
            { episodeNumber: 13, title: "Something More Important Than Life", watched: true },
            { episodeNumber: 14, title: "The House with the Wisteria Family Crest", watched: true },
            { episodeNumber: 15, title: "Mount Natagumo", watched: true },
            { episodeNumber: 16, title: "Letting Someone Else Go First", watched: true },
            { episodeNumber: 17, title: "You Must Master a Single Thing", watched: true },
            { episodeNumber: 18, title: "A Forged Bond", watched: true },
            { episodeNumber: 19, title: "Hinokami", watched: true },
            { episodeNumber: 20, title: "Pretend Family", watched: true },
            { episodeNumber: 21, title: "Against Corps Rules", watched: true },
            { episodeNumber: 22, title: "Master of the Mansion", watched: true },
            { episodeNumber: 23, title: "Hashira Meeting", watched: true },
            { episodeNumber: 24, title: "Rehabilitation Training", watched: true },
            { episodeNumber: 25, title: "Tsuguko, Kanao Tsuyuri", watched: true },
            { episodeNumber: 26, title: "New Mission", watched: true }
        ]
      },
      {
        seasonNumber: 2,
        episodes: [
            { episodeNumber: 1, title: "Flame Hashira Kyojuro Rengoku", watched: false },
            { episodeNumber: 2, title: "Deep Sleep", watched: false },
            { episodeNumber: 3, title: "Should Have Been", watched: false },
            { episodeNumber: 4, title: "Insult", watched: false },
            { episodeNumber: 5, title: "Move Forward!", watched: false },
            { episodeNumber: 6, title: "Akaza", watched: false },
            { episodeNumber: 7, title: "Set My Heart Ablaze", watched: false },
            { episodeNumber: 8, title: "Sound Hashira Tengen Uzui", watched: false },
            { episodeNumber: 9, title: "Infiltrating the Entertainment District", watched: false },
            { episodeNumber: 10, title: "What Are You?", watched: false },
            { episodeNumber: 11, title: "Tonight", watched: false },
            { episodeNumber: 12, title: "Things Are Gonna Get Real Flashy!!", watched: false },
            { episodeNumber: 13, title: "Layered Memories", watched: false },
            { episodeNumber: 14, title: "Transformation", watched: false },
            { episodeNumber: 15, title: "Gathering", watched: false },
            { episodeNumber: 16, title: "Defeating an Upper Rank Demon", watched: false },
            { episodeNumber: 17, title: "Never Give Up", watched: false },
            { episodeNumber: 18, title: "No Matter How Many Lives", watched: false }
        ]
      },
      {
        seasonNumber: 3,
        episodes: [
            { episodeNumber: 1, title: "Someone's Dream", watched: false },
            { episodeNumber: 2, title: "Yoriichi Type Zero", watched: false },
            { episodeNumber: 3, title: "A Sword from Over 300 Years Ago", watched: false },
            { episodeNumber: 4, title: "Thank You, Tokito", watched: false },
            { episodeNumber: 5, title: "Bright Red Sword", watched: false },
            { episodeNumber: 6, title: "Aren't You Going to Become a Hashira?", watched: false },
            { episodeNumber: 7, title: "Awful Villain", watched: false },
            { episodeNumber: 8, title: "The Mu in Muichiro", watched: false },
            { episodeNumber: 9, title: "Mist Hashira Muichiro Tokito", watched: false },
            { episodeNumber: 10, title: "Love Hashira Mitsuri Kanroji", watched: false },
            { episodeNumber: 11, title: "A Connected Bond: Daybreak and First Light", watched: false }
        ]
      },
      {
        seasonNumber: 4,
        episodes: [
            { episodeNumber: 1, title: "To Defeat Muzan Kibutsuji", watched: false },
            { episodeNumber: 2, title: "Water Hashira Giyu Tomioka's Pain", watched: false },
            { episodeNumber: 3, title: "Fully Healed Tanjiro Joins the Hashira Training!!", watched: false },
            { episodeNumber: 4, title: "To Bring a Smile to One's Face", watched: false },
            { episodeNumber: 5, title: "I Even Ate Demons", watched: false },
            { episodeNumber: 6, title: "The Strongest of the Demon Slayer Corps", watched: false },
            { episodeNumber: 7, title: "Stone Hashira Himejima Gyomei", watched: false },
            { episodeNumber: 8, title: "The Hashira Unite", watched: false }
        ]
      }
    ]
  },
  {
    id: '11',
    title: 'Attack on Titan',
    type: 'Anime',
    coverImage: 'https://picsum.photos/seed/11/300/450',
    status: 'Completed',
    rating: 10,
    genre: ['Action', 'Dark Fantasy', 'Post-Apocalyptic'],
    releaseYear: 2013,
    streamingLink: '#',
    synopsis: "In a world where humanity resides within enormous walls to protect themselves from giant man-eating humanoids known as Titans, a young Eren Yeager vows to exterminate the Titans after they bring about the destruction of his hometown and the death of his mother.",
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `E${i + 1}`, watched: true }))},
      { seasonNumber: 2, episodes: Array.from({ length: 12 }, (_, i) => ({ episodeNumber: i + 1, title: `E${i + 1}`, watched: true }))},
      { seasonNumber: 3, episodes: Array.from({ length: 22 }, (_, i) => ({ episodeNumber: i + 1, title: `E${i + 1}`, watched: true }))},
      { seasonNumber: 4, episodes: Array.from({ length: 29 }, (_, i) => ({ episodeNumber: i + 1, title: `The Final Season E${i + 1}`, watched: true }))},
    ]
  },
  {
    id: '12',
    title: 'Jujutsu Kaisen',
    type: 'Anime',
    coverImage: 'https://picsum.photos/seed/12/300/450',
    status: 'Watching',
    rating: 8,
    genre: ['Supernatural', 'Action', 'Dark Fantasy'],
    releaseYear: 2020,
    streamingLink: '#',
    synopsis: 'A high school student with exceptional physical abilities gets involved with a secret society of Jujutsu Sorcerers who fight against cursed spirits, after he accidentally becomes the host of a powerful curse.',
    seasons: [
        { seasonNumber: 1, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: true }))},
        { seasonNumber: 2, episodes: Array.from({ length: 23 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: false }))},
    ]
  }
];
