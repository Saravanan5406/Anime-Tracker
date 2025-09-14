
import type { Show } from './types';

export const mockShows: Show[] = [
  {
    id: '1',
    title: 'Cyber-Odyssey',
    type: 'Anime',
    coverImage: 'https://i.ytimg.com/vi/lvC1ovVD71k/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA0e_hZ6IHpDIh68iC-sit__3a19w',
    status: 'Watching',
    genre: ['Sci-Fi', 'Action'],
    releaseYear: 2023,
    streamingLink: '#',
    synopsis: 'In a neon-lit future, a renegade hacker discovers a corporate conspiracy that threatens to unravel the fabric of society. He must navigate a dangerous world of cybernetically enhanced assassins and artificial intelligences to expose the truth.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
          { episodeNumber: 1, title: 'Echoes of a Ghost', watched: true },
          { episodeNumber: 2, title: 'Chrome and Rust', watched: true },
          { episodeNumber: 3, title: 'The Neon Serpent', watched: true },
          { episodeNumber: 4, title: 'Data Stream Dissonance', watched: true },
          { episodeNumber: 5, title: 'Firewall Breach', watched: true },
          { episodeNumber: 6, 'title': 'Symphony of Silence', watched: true },
          { episodeNumber: 7, title: 'Digital Ghost in the Machine', watched: false },
          { episodeNumber: 8, title: 'Vengeance in Binary', watched: false },
          { episodeNumber: 9, title: 'The Blackout Protocol', watched: false },
          { episodeNumber: 10, title: 'Oracles of the Network', watched: false },
          { episodeNumber: 11, 'title': 'Memory\'s End', watched: false },
          { episodeNumber: 12, title: 'Nexus Collapse', watched: false },
        ],
      },
      {
        seasonNumber: 2,
        episodes: [
          { episodeNumber: 1, title: 'Reawakening', watched: false },
          { episodeNumber: 2, title: 'The Quantum Fugitive', watched: false },
          { episodeNumber: 3, title: 'Whispers of the Deep Web', watched: false },
          { episodeNumber: 4, title: 'Synthetic Souls', watched: false },
          { episodeNumber: 5, title: 'The Glitch in the System', watched: false },
          { episodeNumber: 6, title: 'Chasing Shadows', watched: false },
          { episodeNumber: 7, title: 'The Singularity\'s Edge', watched: false },
          { episodeNumber: 8, title: 'A.I. Uprising', watched: false },
          { episodeNumber: 9, title: 'The Ghost in the Code', watched: false },
          { episodeNumber: 10, title: 'Cybernetic Requiem', watched: false },
          { episodeNumber: 11, 'title': 'Zero Hour', watched: false },
          { episodeNumber: 12, 'title': 'A New Dawn', watched: false },
        ],
      },
    ],
  },
  {
    id: '2',
    title: "The Dragon's Heir",
    type: 'TV Show',
    coverImage: 'https://m.media-amazon.com/images/I/61WvdyppfJL._SL500_.jpg',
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
    coverImage: 'https://thumbs.dreamstime.com/b/tropical-beach-cafe-anime-couple-young-anime-couple-enjoys-relaxing-afternoon-beachside-cafe-overlooking-tranquil-ocean-365007137.jpg',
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
    coverImage: 'https://images.justwatch.com/poster/304171300/s718/season-1.jpg',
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
    coverImage: 'https://i.sstatic.net/yRpHjf0w.jpg',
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
    coverImage: 'https://realwomenofgaming.com/wp-content/uploads/2019/12/death-note-2.jpg',
    status: 'Completed',
    rating: 8.9,
    genre: ['Mystery', 'Supernatural', 'Thriller', 'Psychological'],
    releaseYear: 2006,
    streamingLink: '#',
    synopsis: 'A high school student discovers a supernatural notebook that allows him to kill anyone whose name he writes in it. He decides to use it to rid the world of criminals, but his actions attract the attention of a brilliant detective known only as L.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "Rebirth", watched: true },
            { episodeNumber: 2, title: "Confrontation", watched: true },
            { episodeNumber: 3, title: "Dealings", watched: true },
            { episodeNumber: 4, title: "Pursuit", watched: true },
            { episodeNumber: 5, title: "Tactics", watched: true },
            { episodeNumber: 6, title: "Unraveling", watched: true },
            { episodeNumber: 7, title: "Overcast", watched: true },
            { episodeNumber: 8, title: "Glare", watched: true },
            { episodeNumber: 9, title: "Encounter", watched: true },
            { episodeNumber: 10, title: "Doubt", watched: true },
            { episodeNumber: 11, title: "Assault", watched: true },
            { episodeNumber: 12, title: "Love", watched: true },
            { episodeNumber: 13, title: "Confession", watched: true },
            { episodeNumber: 14, title: "Friend", watched: true },
            { episodeNumber: 15, title: "Wager", watched: true },
            { episodeNumber: 16, title: "Decision", watched: true },
            { episodeNumber: 17, title: "Execution", watched: true },
            { episodeNumber: 18, title: "Ally", watched: true },
            { episodeNumber: 19, title: "Matsuda", watched: true },
            { episodeNumber: 20, title: "Makeshift", watched: true },
            { episodeNumber: 21, title: "Performance", watched: true },
            { episodeNumber: 22, title: "Guidance", watched: true },
            { episodeNumber: 23, title: "Frenzy", watched: true },
            { episodeNumber: 24, title: "Revival", watched: true },
            { episodeNumber: 25, title: "Silence", watched: true },
            { episodeNumber: 26, title: "Renewal", watched: true },
            { episodeNumber: 27, title: "Abduction", watched: true },
            { episodeNumber: 28, title: "Impatience", watched: true },
            { episodeNumber: 29, title: "Father", watched: true },
            { episodeNumber: 30, title: "Justice", watched: true },
            { episodeNumber: 31, title: "Transfer", watched: true },
            { episodeNumber: 32, title: "Selection", watched: true },
            { episodeNumber: 33, title: "Scorn", watched: true },
            { episodeNumber: 34, title: "Vigilance", watched: true },
            { episodeNumber: 35, title: "Malice", watched: true },
            { episodeNumber: 36, title: "1.28", watched: true },
            { episodeNumber: 37, title: "New World", watched: true }
        ]
      },
    ],
  },
  {
    id: '10',
    title: 'Demon Slayer: Kimetsu no Yaiba',
    type: 'Anime',
    coverImage: 'https://demonslayer-anime.com/risshihen/assets/img/top/img_main_pc.jpg',
    status: 'Watching',
    rating: 8.8,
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
    coverImage: 'https://images.justwatch.com/poster/306747132/s718/attack-on-titan.jpg',
    status: 'Completed',
    rating: 9.1,
    genre: ['Action', 'Dark Fantasy', 'Post-Apocalyptic'],
    releaseYear: 2013,
    streamingLink: '#',
    synopsis: "In a world where humanity resides within enormous walls to protect themselves from giant man-eating humanoids known as Titans, a young Eren Yeager vows to exterminate the Titans after they bring about the destruction of his hometown and the death of his mother.",
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "To You, in 2000 Years: The Fall of Shiganshina, Part 1", watched: true },
            { episodeNumber: 2, title: "That Day: The Fall of Shiganshina, Part 2", watched: true },
            { episodeNumber: 3, title: "A Dim Light Amid Despair: Humanity's Comeback, Part 1", watched: true },
            { episodeNumber: 4, title: "The Night of the Closing Ceremony: Humanity's Comeback, Part 2", watched: true },
            { episodeNumber: 5, title: "First Battle: The Struggle for Trost, Part 1", watched: true },
            { episodeNumber: 6, title: "The World the Girl Saw: The Struggle for Trost, Part 2", watched: true },
            { episodeNumber: 7, title: "Small Blade: The Struggle for Trost, Part 3", watched: true },
            { episodeNumber: 8, title: "I Can Hear His Heartbeat: The Struggle for Trost, Part 4", watched: true },
            { episodeNumber: 9, title: "Where the Left Arm Went: The Struggle for Trost, Part 5", watched: true },
            { episodeNumber: 10, title: "Response: The Struggle for Trost, Part 6", watched: true },
            { episodeNumber: 11, title: "Idol: The Struggle for Trost, Part 7", watched: true },
            { episodeNumber: 12, title: "Wound: The Struggle for Trost, Part 8", watched: true },
            { episodeNumber: 13, title: "Primal Desire: The Struggle for Trost, Part 9", watched: true },
            { episodeNumber: 14, title: "Can't Look into His Eyes Yet: Eve of the Counterattack, Part 1", watched: true },
            { episodeNumber: 15, title: "Special Operations Squad: Eve of the Counterattack, Part 2", watched: true },
            { episodeNumber: 16, title: "What Needs to be Done Now: Eve of the Counterattack, Part 3", watched: true },
            { episodeNumber: 17, title: "Female Titan: The 57th Exterior Scouting Mission, Part 1", watched: true },
            { episodeNumber: 18, title: "Forest of Giant Trees: The 57th Exterior Scouting Mission, Part 2", watched: true },
            { episodeNumber: 19, title: "Bite: The 57th Exterior Scouting Mission, Part 3", watched: true },
            { episodeNumber: 20, title: "Erwin Smith: The 57th Exterior Scouting Mission, Part 4", watched: true },
            { episodeNumber: 21, title: "Crushing Blow: The 57th Exterior Scouting Mission, Part 5", watched: true },
            { episodeNumber: 22, title: "The Defeated: The 57th Exterior Scouting Mission, Part 6", watched: true },
            { episodeNumber: 23, title: "Smile: Assault on Stohess, Part 1", watched: true },
            { episodeNumber: 24, title: "Mercy: Assault on Stohess, Part 2", watched: true },
            { episodeNumber: 25, title: "Wall: Assault on Stohess, Part 3", watched: true }
        ]
      },
      {
        seasonNumber: 2,
        episodes: [
            { episodeNumber: 1, title: "Beast Titan", watched: true },
            { episodeNumber: 2, title: "I'm Home", watched: true },
            { episodeNumber: 3, title: "Southwestward", watched: true },
            { episodeNumber: 4, title: "Soldier", watched: true },
            { episodeNumber: 5, title: "Historia", watched: true },
            { episodeNumber: 6, title: "Warrior", watched: true },
            { episodeNumber: 7, title: "Close Combat", watched: true },
            { episodeNumber: 8, title: "The Hunters", watched: true },
            { episodeNumber: 9, title: "Opening", watched: true },
            { episodeNumber: 10, title: "Children", watched: true },
            { episodeNumber: 11, title: "Charge", watched: true },
            { episodeNumber: 12, title: "Scream", watched: true }
        ]
      },
      {
        seasonNumber: 3,
        episodes: [
            { episodeNumber: 1, title: "Smoke Signal", watched: true },
            { episodeNumber: 2, title: "Pain", watched: true },
            { episodeNumber: 3, title: "Old Story", watched: true },
            { episodeNumber: 4, title: "Trust", watched: true },
            { episodeNumber: 5, title: "Reply", watched: true },
            { episodeNumber: 6, title: "Sin", watched: true },
            { episodeNumber: 7, title: "Wish", watched: true },
            { episodeNumber: 8, title: "Outside the Walls of Orvud District", watched: true },
            { episodeNumber: 9, title: "Ruler of the Walls", watched: true },
            { episodeNumber: 10, title: "Friends", watched: true },
            { episodeNumber: 11, title: "Bystander", watched: true },
            { episodeNumber: 12, title: "Night of the Battle to Retake the Wall", watched: true },
            { episodeNumber: 13, title: "The Town Where Everything Began", watched: true },
            { episodeNumber: 14, title: "Thunder Spears", watched: true },
            { episodeNumber: 15, title: "Descent", watched: true },
            { episodeNumber: 16, title: "Perfect Game", watched: true },
            { episodeNumber: 17, title: "Hero", watched: true },
            { episodeNumber: 18, title: "Midnight Sun", watched: true },
            { episodeNumber: 19, title: "The Basement", watched: true },
            { episodeNumber: 20, title: "That Day", watched: true },
            { episodeNumber: 21, title: "The Attack Titan", watched: true },
            { episodeNumber: 22, title: "To the Other Side of the Wall", watched: true }
        ]
      },
      {
        seasonNumber: 4,
        episodes: [
            { episodeNumber: 1, title: "The Other Side of the Sea", watched: true },
            { episodeNumber: 2, title: "Midnight Train", watched: true },
            { episodeNumber: 3, title: "The Door of Hope", watched: true },
            { episodeNumber: 4, title: "From One Hand to Another", watched: true },
            { episodeNumber: 5, title: "Declaration of War", watched: true },
            { episodeNumber: 6, title: "The War Hammer Titan", watched: true },
            { episodeNumber: 7, title: "Assault", watched: true },
            { episodeNumber: 8, title: "Assassin's Bullet", watched: true },
            { episodeNumber: 9, title: "Brave Volunteers", watched: true },
            { episodeNumber: 10, title: "A Sound Argument", watched: true },
            { episodeNumber: 11, title: "Deceiver", watched: true },
            { episodeNumber: 12, title: "Guides", watched: true },
            { episodeNumber: 13, title: "Children of the Forest", watched: true },
            { episodeNumber: 14, title: "Savagery", watched: true },
            { episodeNumber: 15, title: "Sole Salvation", watched: true },
            { episodeNumber: 16, title: "Above and Below", watched: true },
            { episodeNumber: 17, title: "Judgment", watched: true },
            { episodeNumber: 18, title: "Sneak Attack", watched: true },
            { episodeNumber: 19, title: "Two Brothers", watched: true },
            { episodeNumber: 20, title: "Memories of the Future", watched: true },
            { episodeNumber: 21, title: "From You, 2,000 Years Ago", watched: true },
            { episodeNumber: 22, "title": "Thaw", watched: true },
            { episodeNumber: 23, "title": "Sunset", watched: true },
            { episodeNumber: 24, "title": "Pride", watched: true },
            { episodeNumber: 25, "title": "Night of the End", watched: true },
            { episodeNumber: 26, "title": "Traitor", watched: true },
            { episodeNumber: 27, "title": "Retrospective", watched: true },
            { episodeNumber: 28, "title": "The Dawn of Humanity", watched: true },
            { episodeNumber: 29, "title": "The Final Chapters: Special 1", watched: true },
            { episodeNumber: 30, "title": "The Final Chapters: Special 2", watched: true }
        ]
      },
    ]
  },
  {
    id: '12',
    title: 'Jujutsu Kaisen',
    type: 'Anime',
    coverImage: 'https://occ-0-8407-114.1.nflxso.net/dnm/api/v6/Z-WHgqd_TeJxSuha8aZ5WpyLcX8/AAAABdPXLFPbfzuRS2NPsXd5HnKXhKTOhpQ8zbyCrN4IbkdEJ2l6BRGHR7eozAepiuVI-JRetwR3lD5Q26D7yfpdMrwjOBzid9bIKIFK.jpg?r=794n',
    status: 'Watching',
    rating: 8.7,
    genre: ['Supernatural', 'Action', 'Dark Fantasy'],
    releaseYear: 2020,
    streamingLink: '#',
    synopsis: 'A high school student with exceptional physical abilities gets involved with a secret society of Jujutsu Sorcerers who fight against cursed spirits, after he accidentally becomes the host of a powerful curse.',
    seasons: [
        {
            seasonNumber: 1,
            episodes: [
                { episodeNumber: 1, title: "Ryomen Sukuna", watched: true },
                { episodeNumber: 2, title: "For Myself", watched: true },
                { episodeNumber: 3, title: "Girl of Steel", watched: true },
                { episodeNumber: 4, title: "Curse Womb Must Die", watched: true },
                { episodeNumber: 5, title: "Curse Womb Must Die -II-", watched: true },
                { episodeNumber: 6, title: "After Rain", watched: true },
                { episodeNumber: 7, title: "Assault", watched: true },
                { episodeNumber: 8, title: "Boredom", watched: true },
                { episodeNumber: 9, title: "Small Fry and Reverse Retribution", watched: true },
                { episodeNumber: 10, title: "Idle Transfiguration", watched: true },
                { episodeNumber: 11, title: "Narrow-minded", watched: true },
                { episodeNumber: 12, title: "To You, Someday", watched: true },
                { episodeNumber: 13, title: "Tomorrow", watched: true },
                { episodeNumber: 14, title: "Kyoto Sister School Exchange Event - Group Battle 0 -", watched: true },
                { episodeNumber: 15, title: "Kyoto Sister School Exchange Event - Group Battle 1 -", watched: true },
                { episodeNumber: 16, title: "Kyoto Sister School Exchange Event - Group Battle 2 -", watched: true },
                { episodeNumber: 17, title: "Kyoto Sister School Exchange Event - Group Battle 3 -", watched: true },
                { episodeNumber: 18, title: "Sage", watched: true },
                { episodeNumber: 19, title: "Black Flash", watched: true },
                { episodeNumber: 20, title: "Nonstandard", watched: true },
                { episodeNumber: 21, title: "Jujutsu Koshien", watched: true },
                { episodeNumber: 22, title: "The Origin of Blind Obedience", watched: true },
                { episodeNumber: 23, title: "The Origin of Blind Obedience - 2 -", watched: true },
                { episodeNumber: 24, title: "Accomplices", watched: true }
            ]
        },
        {
            seasonNumber: 2,
            episodes: [
                { episodeNumber: 1, title: "Hidden Inventory", watched: false },
                { episodeNumber: 2, title: "Hidden Inventory 2", watched: false },
                { episodeNumber: 3, title: "Hidden Inventory 3", watched: false },
                { episodeNumber: 4, title: "Hidden Inventory 4", watched: false },
                { episodeNumber: 5, title: "Premature Death", watched: false },
                { episodeNumber: 6, title: "It's Like That", watched: false },
                { episodeNumber: 7, title: "Evening Festival", watched: false },
                { episodeNumber: 8, title: "The Shibuya Incident", watched: false },
                { episodeNumber: 9, title: "Shibuya Incident - Gate, Open", watched: false },
                { episodeNumber: 10, title: "Pandemonium", watched: false },
                { episodeNumber: 11, title: "Seance", watched: false },
                { episodeNumber: 12, title: "Blunt Knife", watched: false },
                { episodeNumber: 13, title: "Red Scale", watched: false },
                { episodeNumber: 14, title: "Fluctuations", watched: false },
                { episodeNumber: 15, title: "Sway", watched: false },
                { episodeNumber: 16, title: "Sway, Part 2", watched: false },
                { episodeNumber: 17, title: "Thunderclap", watched: false },
                { episodeNumber: 18, "title": "Right and Wrong", watched: false },
                { episodeNumber: 19, "title": "Right and Wrong, Part 2", watched: false },
                { episodeNumber: 20, "title": "Right and Wrong, Part 3", watched: false },
                { episodeNumber: 21, "title": "Metamorphosis", watched: false },
                { episodeNumber: 22, "title": "Metamorphosis, Part 2", watched: false },
                { episodeNumber: 23, "title": "Shibuya Incident - Gate, Close", watched: false }
            ]
        },
    ]
  },
  {
    id: '13',
    title: 'Naruto Shippuden',
    type: 'Anime',
    coverImage: 'https://images.justwatch.com/poster/244481506/s718/naruto-shippuden.jpg',
    status: 'Plan to Watch',
    rating: 8.7,
    genre: ['Action', 'Adventure', 'Fantasy'],
    releaseYear: 2007,
    streamingLink: '#',
    synopsis: 'Naruto Uzumaki wants to be the best ninja in the land. He\'s done well so far, but with the looming danger of the Akatsuki, he must train harder than ever and leaves his village for intense exercises that will push him to his limits.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 32 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 2,
        episodes: Array.from({ length: 21 }, (_, i) => ({ episodeNumber: i + 33, title: `Episode ${i + 33}`, watched: false })),
      },
      {
        seasonNumber: 3,
        episodes: Array.from({ length: 32 }, (_, i) => ({ episodeNumber: i + 54, title: `Episode ${i + 54}`, watched: false })),
      },
      {
        seasonNumber: 4,
        episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 89, title: `Episode ${i + 89}`, watched: false })),
      },
      {
        seasonNumber: 5,
        episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 113, title: `Episode ${i + 113}`, watched: false })),
      },
      {
        seasonNumber: 6,
        episodes: Array.from({ length: 34 }, (_, i) => ({ episodeNumber: i + 144, title: `Episode ${i + 144}`, watched: false })),
      },
      {
        seasonNumber: 7,
        episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 176, title: `Episode ${i + 176}`, watched: false })),
      },
      {
        seasonNumber: 8,
        episodes: Array.from({ length: 22 }, (_, i) => ({ episodeNumber: i + 200, title: `Episode ${i + 200}`, watched: false })),
      },
      {
        seasonNumber: 9,
        episodes: Array.from({ length: 21 }, (_, i) => ({ episodeNumber: i + 222, title: `Episode ${i + 222}`, watched: false })),
      },
      {
        seasonNumber: 10,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 243, title: `Episode ${i + 243}`, watched: false })),
      },
      {
        seasonNumber: 11,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 276, title: `Episode ${i + 276}`, watched: false })),
      },
      {
        seasonNumber: 12,
        episodes: Array.from({ length: 30 }, (_, i) => ({ episodeNumber: i + 296, title: `Episode ${i + 296}`, watched: false })),
      },
      {
        seasonNumber: 13,
        episodes: Array.from({ length: 23 }, (_, i) => ({ episodeNumber: i + 321, title: `Episode ${i + 321}`, watched: false })),
      },
      {
        seasonNumber: 14,
        episodes: Array.from({ length: 28 }, (_, i) => ({ episodeNumber: i + 349, title: `Episode ${i + 349}`, watched: false })),
      },
      {
        seasonNumber: 15,
        episodes: Array.from({ length: 22 }, (_, i) => ({ episodeNumber: i + 373, title: `Episode ${i + 373}`, watched: false })),
      },
      {
        seasonNumber: 16,
        episodes: Array.from({ length: 20 }, (_, i) => ({ episodeNumber: i + 394, title: `Episode ${i + 394}`, watched: false })),
      },
      {
        seasonNumber: 17,
        episodes: Array.from({ length: 11 }, (_, i) => ({ episodeNumber: i + 414, title: `Episode ${i + 414}`, watched: false })),
      },
      {
        seasonNumber: 18,
        episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 427, title: `Episode ${i + 427}`, watched: false })),
      },
      {
        seasonNumber: 19,
        episodes: Array.from({ length: 20 }, (_, i) => ({ episodeNumber: i + 451, title: `Episode ${i + 451}`, watched: false })),
      },
      {
        seasonNumber: 20,
        episodes: Array.from({ length: 23 }, (_, i) => ({ episodeNumber: i + 471, title: `Episode ${i + 471}`, watched: false })),
      },
      {
        seasonNumber: 21,
        episodes: Array.from({ length: 8 }, (_, i) => ({ episodeNumber: i + 494, title: `Episode ${i + 494}`, watched: false })),
      },
    ]
  },
  {
    id: '14',
    title: 'Fullmetal Alchemist: Brotherhood',
    type: 'Anime',
    coverImage: 'https://images.justwatch.com/poster/81962622/s718/fullmetal-alchemist-brotherhood.jpg',
    status: 'Completed',
    rating: 9.1,
    genre: ['Action', 'Adventure', 'Fantasy', 'Steampunk'],
    releaseYear: 2009,
    streamingLink: '#',
    synopsis: 'Two brothers lose their mother to an incurable disease. With the power of "alchemy", they use this forbidden science to resurrect her. However, their foolish choice costs the elder brother his limbs, and the younger brother his body.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 64 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: true })),
      }
    ]
  },
  {
    id: '15',
    title: 'One Piece',
    type: 'Anime',
    coverImage: 'https://occ-0-8407-116.1.nflxso.net/dnm/api/v6/Z-WHgqd_TeJxSuha8aZ5WpyLcX8/AAAABfjFlp2knrovoWG6xA8-iLLO-4bb86YMqJWGhtNWKCdwcuTkYfrLxLi-Rd83YMp4KpzpBvv3_32kFtMclVF8rKCh2v9CZ9DVLc4S.jpg?r=4d8',
    status: 'Watching',
    rating: 8.9,
    genre: ['Action', 'Adventure', 'Fantasy'],
    releaseYear: 1999,
    streamingLink: '#',
    synopsis: 'Follows the adventures of Monkey D. Luffy and his pirate crew in order to find the greatest treasure ever left by the legendary Pirate, Gold Roger. The famous mystery treasure named "One Piece".',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 61 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: i < 3 })),
      },
      {
        seasonNumber: 2,
        episodes: Array.from({ length: 16 }, (_, i) => ({ episodeNumber: i + 62, title: `Episode ${i + 62}`, watched: false })),
      },
      {
        seasonNumber: 3,
        episodes: Array.from({ length: 15 }, (_, i) => ({ episodeNumber: i + 78, title: `Episode ${i + 78}`, watched: false })),
      },
      {
        seasonNumber: 4,
        episodes: Array.from({ length: 38 }, (_, i) => ({ episodeNumber: i + 93, title: `Episode ${i + 93}`, watched: false })),
      },
      {
        seasonNumber: 5,
        episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 131, title: `Episode ${i + 131}`, watched: false })),
      },
      {
        seasonNumber: 6,
        episodes: Array.from({ length: 52 }, (_, i) => ({ episodeNumber: i + 144, title: `Episode ${i + 144}`, watched: false })),
      },
      {
        seasonNumber: 7,
        episodes: Array.from({ length: 14 }, (_, i) => ({ episodeNumber: i + 196, title: `Episode ${i + 196}`, watched: false })),
      },
      {
        seasonNumber: 8,
        episodes: Array.from({ length: 33 }, (_, i) => ({ episodeNumber: i + 210, title: `Episode ${i + 210}`, watched: false })),
      },
      {
        seasonNumber: 9,
        episodes: Array.from({ length: 21 }, (_, i) => ({ episodeNumber: i + 229, title: `Episode ${i + 229}`, watched: false })),
      },
      {
        seasonNumber: 10,
        episodes: Array.from({ length: 119 }, (_, i) => ({ episodeNumber: i + 264, title: `Episode ${i + 264}`, watched: false })),
      },
      {
        seasonNumber: 11,
        episodes: Array.from({ length: 47 }, (_, i) => ({ episodeNumber: i + 337, title: `Episode ${i + 337}`, watched: false })),
      },
      {
        seasonNumber: 12,
        episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 385, title: `Episode ${i + 385}`, watched: false })),
      },
      {
        seasonNumber: 13,
        episodes: Array.from({ length: 60 }, (_, i) => ({ episodeNumber: i + 422, title: `Episode ${i + 422}`, watched: false })),
      },
      {
        seasonNumber: 14,
        episodes: Array.from({ length: 67 }, (_, i) => ({ episodeNumber: i + 493, title: `Episode ${i + 493}`, watched: false })),
      },
      {
        seasonNumber: 15,
        episodes: Array.from({ length: 62 }, (_, i) => ({ episodeNumber: i + 579, title: `Episode ${i + 579}`, watched: false })),
      },
      {
        seasonNumber: 16,
        episodes: Array.from({ length: 118 }, (_, i) => ({ episodeNumber: i + 629, title: `Episode ${i + 629}`, watched: false })),
      },
      {
        seasonNumber: 17,
        episodes: Array.from({ length: 131 }, (_, i) => ({ episodeNumber: i + 751, title: `Episode ${i + 751}`, watched: false })),
      },
      {
        seasonNumber: 18,
        episodes: Array.from({ length: 109 }, (_, i) => ({ episodeNumber: i + 892, title: `Episode ${i + 892}`, watched: false })),
      },
      {
        seasonNumber: 19,
        episodes: Array.from({ length: 145 }, (_, i) => ({ episodeNumber: i + 1005, title: `Episode ${i + 1005}`, watched: false })),
      },
    ]
  },
  {
    id: '16',
    title: 'Steins;Gate',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BZjI1YjZiMDUtZTI3MC00YTA5LWIzMmMtZmQ0NTZiYWM4NTYwXkEyXkFqcGc@._V1_.jpg',
    status: 'Plan to Watch',
    rating: 9.1,
    genre: ['Sci-Fi', 'Thriller', 'Psychological'],
    releaseYear: 2011,
    streamingLink: '#',
    synopsis: 'A group of friends have customized their microwave so that it can send text messages to the past. As they perform different experiments, an organization named SERN who has been doing their own research on time travel tracks them down and now the friends have to find a way to avoid being captured by them.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: false })),
      }
    ]
  },
  {
    id: '17',
    title: 'My Hero Academia',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/S/pv-target-images/2d91f2d189f181e31a98bd6573977619ed1e0b8425905b8ba2df17ad6b4ccb07.jpg',
    status: 'Watching',
    rating: 8.3,
    genre: ['Action', 'Adventure', 'Superhero'],
    releaseYear: 2016,
    streamingLink: '#',
    synopsis: 'In a world where people with superpowers (known as "Quirks") are the norm, a boy born without a Quirk dreams of becoming a superhero himself. He is scouted by the world\'s greatest hero, who shares his Quirk with the boy and enrolls him in a high school for heroes in training.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `S1 Episode ${i + 1}`, watched: true })),
      },
      {
        seasonNumber: 2,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S2 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 3,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S3 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 4,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S4 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 5,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S5 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 6,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S6 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 7,
        episodes: Array.from({ length: 21 }, (_, i) => ({ episodeNumber: i + 1, title: `S7 Episode ${i + 1}`, watched: false })),
      }
    ],
  },
  {
    id: '18',
    title: 'Sword Art Online',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BN2NhYzU2NDEtYzI1NS00MjgzLThjZGUtOTYxNGJkZjZmNDdjXkEyXkFqcGc@._V1_QL75_UY281_CR6,0,190,281_.jpg',
    status: 'Completed',
    rating: 7.2,
    genre: ['Action', 'Adventure', 'Fantasy', 'Sci-Fi'],
    releaseYear: 2012,
    streamingLink: '#',
    synopsis: 'In the near future, a Virtual Reality Massive Multiplayer Online Role-Playing Game (VRMMORPG) called Sword Art Online is released. With the NerveGear, a helmet that stimulates the user\'s five senses via their brain, players can experience and control their in-game characters with their minds. But an unexpected event occurs when the creator of the game traps the players in a virtual world where death in the game means death in the real world.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "The World of Swords", watched: true },
            { episodeNumber: 2, title: "Beater", watched: true },
            { episodeNumber: 3, title: "The Red-Nosed Reindeer", watched: true },
            { episodeNumber: 4, title: "The Black Swordsman", watched: true },
            { episodeNumber: 5, title: "A Murder in the Safe Zone", watched: true },
            { episodeNumber: 6, title: "The Ghostly Avenger", watched: true },
            { episodeNumber: 7, title: "The Warmth of the Heart", watched: true },
            { episodeNumber: 8, title: "The Sword Dance of Black and White", watched: true },
            { episodeNumber: 9, title: "The Blue-Eyed Demon", watched: true },
            { episodeNumber: 10, title: "Crimson Killing Intent", watched: true },
            { episodeNumber: 11, title: "The Girl of the Morning Dew", watched: true },
            { episodeNumber: 12, title: "Yui's Heart", watched: true },
            { episodeNumber: 13, title: "Edge of Hell's Abyss", watched: true },
            { episodeNumber: 14, title: "The End of the World", watched: true },
            { episodeNumber: 15, title: "Return", watched: true },
            { episodeNumber: 16, title: "Land of the Fairies", watched: true },
            { episodeNumber: 17, title: "The Captive Queen", watched: true },
            { episodeNumber: 18, title: "To the World Tree", watched: true },
            { episodeNumber: 19, title: "The Lugru Corridor", watched: true },
            { episodeNumber: 20, title: "General of the Blazing Flame", watched: true },
            { episodeNumber: 21, title: "The Truth of Alfheim", watched: true },
            { episodeNumber: 22, title: "The Grand Quest", watched: true },
            { episodeNumber: 23, title: "Bonds", watched: true },
            { episodeNumber: 24, title: "Gilded Hero", watched: true },
            { episodeNumber: 25, title: "The World Seed", watched: true }
        ]
      },
    ],
  },
  {
    id: '19',
    title: 'Hunter x Hunter (2011)',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BYzYxOTlkYzctNGY2MC00MjNjLWIxOWMtY2QwYjcxZWIwMmEwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    status: 'Plan to Watch',
    rating: 9.0,
    genre: ['Action', 'Adventure', 'Fantasy'],
    releaseYear: 2011,
    streamingLink: '#',
    synopsis: 'Gon Freecss is a young boy living on Whale Island. He learns from "Hunter" Kite, that his father, who he was told was dead, is still alive and a world-renowned Hunter. Gon leaves his home to follow in his father\'s footsteps and become a Hunter, taking the rigorous Hunter Examination and making new friends along the way.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 148 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: false })),
      },
    ],
  },
  {
    id: '20',
    title: 'Code Geass: Lelouch of the Rebellion',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/S/pv-target-images/78eb46c24843097e6a78f8cb9aa0818b639ce6a9bf96680be8f6063aa53976e0.jpg',
    status: 'Completed',
    rating: 8.9,
    genre: ['Action', 'Mecha', 'Sci-Fi', 'Military'],
    releaseYear: 2006,
    streamingLink: '#',
    synopsis: 'In an alternate timeline, the world is divided into three superpowers. The story follows an exiled prince, Lelouch vi Britannia, who obtains the "Power of Kings"—a mysterious power called Geass—and leads a rebellion against the Holy Britannian Empire, a superpower that has conquered his home country.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `Stage ${i + 1}`, watched: true })),
      },
      {
        seasonNumber: 2,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `Turn ${i + 1}`, watched: true })),
      },
    ],
  },
  {
    id: '21',
    title: 'Spy x Family',
    type: 'Anime',
    coverImage: 'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781974740765/spy-x-family-the-official-guide-eyes-only-9781974740765_hr.jpg',
    status: 'Watching',
    rating: 8.6,
    genre: ['Comedy', 'Action', 'Slice of Life'],
    releaseYear: 2022,
    streamingLink: '#',
    synopsis: 'A spy on an undercover mission gets married and adopts a child as part of his cover. His wife and daughter have secrets of their own: she is a deadly assassin, and his daughter is a telepath. They must live together as a family while hiding their true identities from each other.',
    seasons: [
        {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "Operation Strix", watched: true },
            { episodeNumber: 2, title: "Secure a Wife", watched: true },
            { episodeNumber: 3, title: "Prepare for the Interview", watched: true },
            { episodeNumber: 4, title: "The Prestigious School's Interview", watched: true },
            { episodeNumber: 5, title: "Will They Pass or Fail", watched: true },
            { episodeNumber: 6, title: "The Friendship Scheme", watched: true },
            { episodeNumber: 7, title: "The Target's Second Son", watched: true },
            { episodeNumber: 8, title: "The Counter-Secret Police Cover Operation", watched: true },
            { episodeNumber: 9, title: "Show Off How in Love You Are", watched: true },
            { episodeNumber: 10, title: "The Great Dodgeball Plan", watched: true },
            { episodeNumber: 11, title: "Stella", watched: true },
            { episodeNumber: 12, title: "Penguin Park", watched: true },
            { episodeNumber: 13, title: "Project Apple", watched: false },
            { episodeNumber: 14, title: "Disarm the Time Bomb", watched: false },
            { episodeNumber: 15, title: "A New Family Member", watched: false },
            { episodeNumber: 16, title: "Yor's Kitchen / The Informant's Great Romance Plan", watched: false },
            { episodeNumber: 17, title: "Carry Out the Griffin Plan / Fullmetal Lady", watched: false },
            { episodeNumber: 18, title: "Uncle the Private Tutor / Daybreak", watched: false },
            { episodeNumber: 19, title: "A Revenge Plot Against Desmond / Mama, Becomes the Wind", watched: false },
            { episodeNumber: 20, title: "Investigate the General Hospital / Decipher the Coded Message", watched: false },
            { episodeNumber: 21, title: "Nightfall / First Fit of Jealousy", watched: false },
            { episodeNumber: 22, title: "The Underground Tennis Tournament: The Campbelldon", watched: false },
            { episodeNumber: 23, title: "The Unwavering Path", watched: false },
            { episodeNumber: 24, title: "The Role of a Mother and Wife / Shopping with Friends", watched: false },
            { episodeNumber: 25, title: "First Contact", watched: false }
        ]
      },
      {
        seasonNumber: 2,
        episodes: [
            { episodeNumber: 1, title: "Follow Mama and Papa", watched: false },
            { episodeNumber: 2, title: "Bond's Strategy to Stay Alive / Damian's Field Trip", watched: false },
            { episodeNumber: 3, title: "Mission and Family / The Elegant Bondman", watched: false },
            { episodeNumber: 4, title: "The Pastry of Knowledge / The Informant's Great Romance Plan II", watched: false },
            { episodeNumber: 5, "title": "Plan to Cross the Border", watched: false },
            { episodeNumber: 6, "title": "The Fearsome Luxury Cruise Ship", watched: false },
            { episodeNumber: 7, "title": "Who Is This Mission For?", watched: false },
            { episodeNumber: 8, "title": "The Symphony Upon the Ship", watched: false },
            { episodeNumber: 9, "title": "The Hand That Connects to the Future", watched: false },
            { episodeNumber: 10, "title": "Enjoy the Resort to the Fullest / Bragging About Vacation", watched: false },
            { episodeNumber: 11, "title": "Berlint in Love / Nightfall's Daily Life", watched: false },
            { episodeNumber: 12, "title": "Part of the Family", watched: false }
        ]
      }
    ]
  },
  {
    id: '22',
    title: 'One-Punch Man',
    type: 'Anime',
    coverImage: 'https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12998544_b_v8_ab.jpg',
    status: 'Plan to Watch',
    rating: 8.5,
    genre: ['Action', 'Comedy', 'Superhero', 'Parody'],
    releaseYear: 2015,
    streamingLink: '#',
    synopsis: 'The story of Saitama, a hero who can defeat any enemy with a single punch, but seeks to find a worthy opponent after growing bored by a lack of challenge in his fight against evil.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "The Strongest Man", watched: false },
            { episodeNumber: 2, title: "The Lone Cyborg", watched: false },
            { episodeNumber: 3, title: "The Obsessive Scientist", watched: false },
            { episodeNumber: 4, title: "The Modern-Day Ninja", watched: false },
            { episodeNumber: 5, title: "The Ultimate Master", watched: false },
            { episodeNumber: 6, title: "The Terrifying City", watched: false },
            { episodeNumber: 7, title: "The Ultimate Disciple", watched: false },
            { episodeNumber: 8, title: "The Deep Sea King", watched: false },
            { episodeNumber: 9, title: "Unyielding Justice", watched: false },
            { episodeNumber: 10, title: "Unparalleled Peril", watched: false },
            { episodeNumber: 11, title: "The Dominator of the Universe", watched: false },
            { episodeNumber: 12, title: "The Strongest Hero", watched: false }
        ]
      },
      {
        seasonNumber: 2,
        episodes: [
            { episodeNumber: 1, title: "The Hero's Return", watched: false },
            { episodeNumber: 2, title: "The Human Monster", watched: false },
            { episodeNumber: 3, title: "The Hunt Begins", watched: false },
            { episodeNumber: 4, title: "The Metal Bat", watched: false },
            { episodeNumber: 5, title: "The Martial Arts Tournament", watched: false },
            { episodeNumber: 6, title: "The Monster's Uprising", watched: false },
            { episodeNumber: 7, title: "The Class S Heroes", watched: false },
            { episodeNumber: 8, title: "The Resistance of the Strong", watched: false },
            { episodeNumber: 9, title: "The Troubles of the Strongest", watched: false },
            { episodeNumber: 10, title: "The Encircling Net of Justice", watched: false },
            { episodeNumber: 11, title: "Everyone's Dignity", watched: false },
            { episodeNumber: 12, title: "The Wipeout of the Disciples", watched: false }
        ]
      }
    ]
  },
  {
    id: '23',
    title: 'Vinland Saga',
    type: 'Anime',
    coverImage: 'https://images.justwatch.com/poster/306138553/s718/season-1.jpg',
    status: 'Watching',
    rating: 8.8,
    genre: ['Historical', 'Action', 'Adventure', 'Drama'],
    releaseYear: 2019,
    streamingLink: '#',
    synopsis: 'A young boy named Thorfinn finds himself in a quest for revenge against the man who murdered his father. The story is set in the early 11th century and is a dramatic and violent tale of the Vikings.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "Somewhere Not Here", watched: true },
            { episodeNumber: 2, title: "Sword", watched: true },
            { episodeNumber: 3, title: "Troll", watched: true },
            { episodeNumber: 4, title: "A True Warrior", watched: false },
            { episodeNumber: 5, title: "The Troll's Son", watched: false },
            { episodeNumber: 6, title: "The Journey Begins", watched: false },
            { episodeNumber: 7, title: "Normanni", watched: false },
            { episodeNumber: 8, title: "Beyond the End of the Sea", watched: false },
            { episodeNumber: 9, title: "The Battle of London Bridge", watched: false },
            { episodeNumber: 10, title: "Ragnarok", watched: false },
            { episodeNumber: 11, title: "A Gamble", watched: false },
            { episodeNumber: 12, title: "The Land on the Far Bank", watched: false },
            { episodeNumber: 13, title: "Child of a Hero", watched: false },
            { episodeNumber: 14, title: "The Light of Dawn", watched: false },
            { episodeNumber: 15, title: "After the Snow", watched: false },
            { episodeNumber: 16, title: "History of Beasts", watched: false },
            { episodeNumber: 17, title: "Servant", watched: false },
            { episodeNumber: 18, title: "Out of the Cradle", watched: false },
            { episodeNumber: 19, title: "United Front", watched: false },
            { episodeNumber: 20, title: "Crown", watched: false },
            { episodeNumber: 21, title: "Reunion", watched: false },
            { episodeNumber: 22, title: "Lone Wolf", watched: false },
            { episodeNumber: 23, title: "Miscalculation", watched: false },
            { episodeNumber: 24, title: "End of the Prologue", watched: false }
        ]
      },
      {
        seasonNumber: 2,
        episodes: [
            { episodeNumber: 1, title: "Slave", watched: false },
            { episodeNumber: 2, title: "Einar's Story", watched: false },
            { episodeNumber: 3, title: "Snake", watched: false },
            { episodeNumber: 4, title: "Awakening", watched: false },
            { episodeNumber: 5, title: "The Path of Blood", watched: false },
            { episodeNumber: 6, title: "I Want a Horse", watched: false },
            { episodeNumber: 7, title: "Iron and Wood", watched: false },
            { episodeNumber: 8, "title": "An Empty Man", watched: false },
            { episodeNumber: 9, "title": "Oath", watched: false },
            { episodeNumber: 10, "title": "Cursed Head", watched: false },
            { episodeNumber: 11, "title": "The King and the Sword", watched: false },
            { episodeNumber: 12, "title": "For the Love That Was Lost", watched: false },
            { episodeNumber: 13, "title": "Dark Clouds", watched: false },
            { episodeNumber: 14, "title": "Freedom", watched: false },
            { episodeNumber: 15, "title": "Storm", watched: false },
            { episodeNumber: 16, "title": "Cause", watched: false },
            { episodeNumber: 17, "title": "Way Home", watched: false },
            { episodeNumber: 18, "title": "The First Measure", watched: false },
            { episodeNumber: 19, "title": "War at Ketil's Farm", watched: false },
            { episodeNumber: 20, "title": "Pain", watched: false },
            { episodeNumber: 21, "title": "The Courage", watched: false },
            { episodeNumber: 22, "title": "The King's Rebellion", watched: false },
            { episodeNumber: 23, "title": "Two Paths", watched: false },
            { episodeNumber: 24, "title": "Homeland", watched: false }
        ]
      }
    ]
  },
  {
    id: '24',
    title: 'Neon Genesis Evangelion',
    type: 'Anime',
    coverImage: 'https://images-cdn.ubuy.co.in/65e294ffb18658364a384687-neon-genesis-evangelion-death-rebirth.jpg',
    status: 'Completed',
    rating: 8.5,
    genre: ['Mecha', 'Psychological', 'Post-Apocalyptic', 'Drama'],
    releaseYear: 1995,
    streamingLink: '#',
    synopsis: 'In a post-apocalyptic world, a special agency, NERV, is created to combat alien threats known as "Angels" using giant mechas called "Evangelions". A young boy, Shinji Ikari, is forced to become a pilot and struggles with the emotional burden of the task.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "Angel Attack", watched: true },
            { episodeNumber: 2, title: "The Beast", watched: true },
            { episodeNumber: 3, title: "A Transfer", watched: true },
            { episodeNumber: 4, title: "Hedgehog's Dilemma", watched: true },
            { episodeNumber: 5, title: "Rei I", watched: true },
            { episodeNumber: 6, title: "Rei II", watched: true },
            { episodeNumber: 7, title: "A Human Work", watched: true },
            { episodeNumber: 8, title: "Asuka Strikes!", watched: true },
            { episodeNumber: 9, title: "Both of You, Dance Like You Want to Win!", watched: true },
            { episodeNumber: 10, title: "Magmadiver", watched: true },
            { episodeNumber: 11, title: "The Day Tokyo-3 Stood Still", watched: true },
            { episodeNumber: 12, title: "She said, 'Don't make others suffer for your personal hatred.'", watched: true },
            { episodeNumber: 13, title: "Lilliputian Hitcher", watched: true },
            { episodeNumber: 14, title: "Weaving a Story", watched: true },
            { episodeNumber: 15, title: "Those women longed for the touch of others' lips, and thus invited their kisses.", watched: true },
            { episodeNumber: 16, title: "Splitting of the Breast", watched: true },
            { episodeNumber: 17, title: "Fourth Children", watched: true },
            { episodeNumber: 18, title: "Ambivalence", watched: true },
            { episodeNumber: 19, title: "Introjection", watched: true },
            { episodeNumber: 20, title: "Weaving a Story 2: Oral Stage", watched: true },
            { episodeNumber: 21, title: "He was aware that he was still a child.", watched: true },
            { episodeNumber: 22, title: "Don't Be.", watched: true },
            { episodeNumber: 23, title: "Rei III", watched: true },
            { episodeNumber: 24, title: "The Beginning and the End, or 'Knockin' on Heaven's Door'", watched: true },
            { episodeNumber: 25, title: "Do you love me?", watched: true },
            { episodeNumber: 26, title: "Take care of yourself.", watched: true }
        ]
      }
    ]
  },
  {
    id: '25',
    title: 'Cowboy Bebop',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BM2VhZjk2MWMtZjc2OC00YzA4LWI0NzAtZGQ1YjVkOTk5YzVlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    status: 'Completed',
    rating: 8.9,
    genre: ['Sci-Fi', 'Action', 'Adventure', 'Space Western'],
    releaseYear: 1998,
    streamingLink: '#',
    synopsis: 'In 2071, a ragtag crew of bounty hunters, known as "Cowboys," travels the solar system on their ship, the Bebop. Each member has a dark past they are running from, but together, they take on dangerous jobs to make a living.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
            { episodeNumber: 1, title: "Asteroid Blues", watched: true },
            { episodeNumber: 2, title: "Stray Dog Strut", watched: true },
            { episodeNumber: 3, title: "Honky Tonk Women", watched: true },
            { episodeNumber: 4, title: "Gateway Shuffle", watched: true },
            { episodeNumber: 5, title: "Ballad of Fallen Angels", watched: true },
            { episodeNumber: 6, title: "Sympathy for the Devil", watched: true },
            { episodeNumber: 7, title: "Heavy Metal Queen", watched: true },
            { episodeNumber: 8, title: "Waltz for Venus", watched: true },
            { episodeNumber: 9, title: "Jamming with Edward", watched: true },
            { episodeNumber: 10, title: "Ganymede Elegy", watched: true },
            { episodeNumber: 11, title: "Toys in the Attic", watched: true },
            { episodeNumber: 12, title: "Jupiter Jazz, Part 1", watched: true },
            { episodeNumber: 13, title: "Jupiter Jazz, Part 2", watched: true },
            { episodeNumber: 14, title: "Bohemian Rhapsody", watched: true },
            { episodeNumber: 15, title: "My Funny Valentine", watched: true },
            { episodeNumber: 16, title: "Black Dog Serenade", watched: true },
            { episodeNumber: 17, title: "Mushroom Samba", watched: true },
            { episodeNumber: 18, title: "Speak Like a Child", watched: true },
            { episodeNumber: 19, title: "Wild Horses", watched: true },
            { episodeNumber: 20, title: "Pierrot le Fou", watched: true },
            { episodeNumber: 21, title: "Boogie Woogie Feng Shui", watched: true },
            { episodeNumber: 22, title: "Cowboy Funk", watched: true },
            { episodeNumber: 23, title: "Brain Scratch", watched: true },
            { episodeNumber: 24, "title": "Hard Luck Woman", watched: true },
            { episodeNumber: 25, title: "The Real Folk Blues, Part 1", watched: true },
            { episodeNumber: 26, title: "The Real Folk Blues, Part 2", watched: true }
        ]
      }
    ]
  },
  {
    id: '26',
    title: 'Mob Psycho 100',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BYzU3NDM4ZjgtY2UyMi00YTczLTgyNDEtMjBiMDJlOGUxNjcxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    status: 'Plan to Watch',
    rating: 8.6,
    genre: ['Action', 'Comedy', 'Supernatural'],
    releaseYear: 2016,
    synopsis: 'A young boy, Shigeo Kageyama, nicknamed "Mob," is a powerful esper. He tries to suppress his powers to live a normal life, but when his emotions surge to 100%, his psychic energy is unleashed.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: [
          { episodeNumber: 1, title: "Self-Proclaimed Psychic: Reigen Arataka ~And Mob~", watched: false },
          { episodeNumber: 2, title: "Doubts About Youth ~The Telepathy Club Appears~", watched: false },
          { episodeNumber: 3, title: "An Invitation to a Meeting ~Simply Put, I Just Want to Be Popular~", watched: false },
          { episodeNumber: 4, title: "Idiots' Event ~Kin~", watched: false },
          { episodeNumber: 5, title: "OCHIMUSHA ~Psychic Powers and I~", watched: false },
          { episodeNumber: 6, title: "Discord ~To Become One~", watched: false },
          { episodeNumber: 7, title: "Exaltation ~I've Obtained Loss~", watched: false },
          { episodeNumber: 8, title: "The Older Brother Bows ~Destructive Intent~", watched: false },
          { episodeNumber: 9, title: "'Claw' ~7th Division~", watched: false },
          { episodeNumber: 10, title: "The Heinous Aura ~Mastermind~", watched: false },
          { episodeNumber: 11, title: "Master ~Leader~", watched: false },
          { episodeNumber: 12, title: "Mob and Reigen ~A Giant Tsuchinoko Appears~", watched: false },
        ]
      },
      {
        seasonNumber: 2,
        episodes: [
          { episodeNumber: 1, title: "Ripped Apart ~Someone Is Watching~", watched: false },
          { episodeNumber: 2, title: "Urban Legends ~Encountering Rumors~", watched: false },
          { episodeNumber: 3, title: "One Danger After Another ~Degeneration~", watched: false },
          { episodeNumber: 4, title: "Inside ~Evil Spirit~", watched: false },
          { episodeNumber: 5, title: "Discord ~Choices~", watched: false },
          { episodeNumber: 6, title: "Poor, Lonely Whitey", watched: false },
          { episodeNumber: 7, title: "Cornered ~True Identity~", watched: false },
          { episodeNumber: 8, title: "Even Then ~Continue Forward~", watched: false },
          { episodeNumber: 9, title: "Show Me What You've Got ~Band Together~", watched: false },
          { episodeNumber: 10, title: "Collision ~Power Type~", watched: false },
          { episodeNumber: 11, title: "Guidance ~Psychic Sensor~", watched: false },
          { episodeNumber: 12, title: "The Battle for Social Rehabilitation ~Friendship~", watched: false },
          { episodeNumber: 13, title: "Boss Fight ~The Final Light~", watched: false },
        ]
      },
      {
        seasonNumber: 3,
        episodes: [
          { episodeNumber: 1, title: "Future ~Career Paths~", watched: false },
          { episodeNumber: 2, title: "Amakusa Haruaki, the Yokai Hunter ~The Threat of a Hundred Demons!!~", watched: false },
          { episodeNumber: 3, title: "Getting Carried Away ~100%~", watched: false },
          { episodeNumber: 4, title: "Divine Tree 1 ~The Founder Appears~", watched: false },
          { episodeNumber: 5, title: "Divine Tree 2 ~???~", watched: false },
          { episodeNumber: 6, title: "Divine Tree 3 ~Dimple Is~", watched: false },
          { episodeNumber: 7, title: "Transmission 1 ~Winter Break~", watched: false },
          { episodeNumber: 8, title: "Transmission 2 ~Encountering the Unknown~", watched: false },
          { episodeNumber: 9, title: "Mob 1 ~Moving~", watched: false },
          { episodeNumber: 10, title: "Mob 2 ~Rival~", watched: false },
          { episodeNumber: 11, title: "Mob 3 ~Trauma~", watched: false },
          { episodeNumber: 12, title: "Confession ~The Future~", watched: false },
        ]
      }
    ]
  },
  {
    id: '27',
    title: 'Haikyuu!!',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BYjYxMWFlYTAtYTk0YS00NTMxLWJjNTQtM2E0NjdhYTRhNzE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    status: 'Plan to Watch',
    rating: 8.7,
    genre: ['Sports', 'Comedy', 'Drama'],
    releaseYear: 2014,
    synopsis: 'Inspired after watching a volleyball ace, short-statured Shoyo Hinata revives his middle school\'s volleyball club. Their first and last match is a crushing defeat by the "King of the Court," Tobio Kageyama. Vowing revenge, Hinata joins the Karasuno High School volleyball team, only to find that Kageyama is his new teammate.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S1 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 2,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S2 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 3,
        episodes: Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `S3 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 4,
        episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S4 Episode ${i + 1}`, watched: false })),
      }
    ]
  },
  {
    id: '28',
    title: 'Your Lie in April',
    type: 'Anime',
    coverImage: 'https://images.justwatch.com/poster/323421255/s718/your-lie-in-april.jpg',
    status: 'Plan to Watch',
    rating: 8.6,
    genre: ['Music', 'Romance', 'Drama'],
    releaseYear: 2014,
    synopsis: 'A piano prodigy who lost his ability to play after a traumatic event in his childhood is drawn back into the world of music by a free-spirited violinist. She helps him see music in a new light, but she has a secret of her own.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 22 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: false })),
      }
    ]
  },
  {
    id: '29',
    title: "JoJo's Bizarre Adventure",
    type: 'Anime',
    coverImage: 'https://image.api.playstation.com/cdn/UP0700/CUSA04897_00/9KyMrO6GjTtcrj1lC0aBENsrJroVszez.png',
    status: 'Plan to Watch',
    rating: 8.5,
    genre: ['Action', 'Adventure', 'Supernatural'],
    releaseYear: 2012,
    synopsis: 'The story of the Joestar family, a family whose various members discover they are destined to take down supernatural foes using unique powers they possess. The series is split into parts, each following a different descendant of the Joestar family.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `S1 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 2,
        episodes: Array.from({ length: 48 }, (_, i) => ({ episodeNumber: i + 1, title: `S2 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 3,
        episodes: Array.from({ length: 39 }, (_, i) => ({ episodeNumber: i + 1, title: `S3 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 4,
        episodes: Array.from({ length: 39 }, (_, i) => ({ episodeNumber: i + 1, title: `S4 Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 5,
        episodes: Array.from({ length: 38 }, (_, i) => ({ episodeNumber: i + 1, title: `S5 Episode ${i + 1}`, watched: false })),
      }
    ]
  },
  {
    id: '30',
    title: 'Made in Abyss',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BZjM4ODA5YTktNjliMC00NzI5LTk3ZTctZWYyYWEyNTJhMmQzXkEyXkFqcGc@._V1_.jpg',
    status: 'Plan to Watch',
    rating: 8.4,
    genre: ['Adventure', 'Dark Fantasy', 'Sci-Fi'],
    releaseYear: 2017,
    synopsis: 'A young girl named Riko dreams of becoming a legendary "Cave Raider" like her mother and exploring the giant, mysterious chasm known as the Abyss. One day, she meets a humanoid robot named Reg, and together they descend into the depths of the Abyss, facing its beautiful but deadly wonders.',
    seasons: [
      {
        seasonNumber: 1,
        episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: false })),
      },
      {
        seasonNumber: 2,
        episodes: Array.from({ length: 12 }, (_, i) => ({ episodeNumber: i + 1, title: `S2 Episode ${i + 1}`, watched: false })),
      }
    ]
  },
  {
    id: '31',
    title: 'Breaking Bad',
    type: 'TV Show',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BZjI1YjZiMDUtZTI3MC00YTA5LWIzMmMtZmQ0NTZiYWM4NTYwXkEyXkFqcGc@._V1_QL75_UX190_CR0,2,190,281_.jpg',
    status: 'Plan to Watch',
    rating: 9.5,
    genre: ['Crime', 'Drama', 'Thriller'],
    releaseYear: 2008,
    synopsis: 'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family\'s future.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 7 }, (_, i) => ({ episodeNumber: i + 1, title: `S1E${i + 1}`, watched: false }))},
      { seasonNumber: 2, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `S2E${i + 1}`, watched: false }))},
      { seasonNumber: 3, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `S3E${i + 1}`, watched: false }))},
      { seasonNumber: 4, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `S4E${i + 1}`, watched: false }))},
      { seasonNumber: 5, episodes: Array.from({ length: 16 }, (_, i) => ({ episodeNumber: i + 1, title: `S5E${i + 1}`, watched: false }))},
    ]
  },
  {
    id: '32',
    title: 'Game of Thrones',
    type: 'TV Show',
    coverImage: 'https://m.media-amazon.com/images/I/71P+4DslKmL._UF1000,1000_QL80_.jpg',
    status: 'Completed',
    rating: 9.2,
    genre: ['Fantasy', 'Drama', 'Action'],
    releaseYear: 2011,
    synopsis: 'Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.',
    seasons: [
       { seasonNumber: 1, episodes: Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `S1E${i + 1}`, watched: true }))},
       { seasonNumber: 2, episodes: Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `S2E${i + 1}`, watched: true }))},
       { seasonNumber: 3, episodes: Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `S3E${i + 1}`, watched: true }))},
       { seasonNumber: 4, episodes: Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `S4E${i + 1}`, watched: true }))},
       { seasonNumber: 5, episodes: Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `S5E${i + 1}`, watched: true }))},
       { seasonNumber: 6, episodes: Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `S6E${i + 1}`, watched: true }))},
       { seasonNumber: 7, episodes: Array.from({ length: 7 }, (_, i) => ({ episodeNumber: i + 1, title: `S7E${i + 1}`, watched: true }))},
       { seasonNumber: 8, episodes: Array.from({ length: 6 }, (_, i) => ({ episodeNumber: i + 1, title: `S8E${i + 1}`, watched: true }))},
    ]
  },
  {
    id: '33',
    title: 'Stranger Things',
    type: 'TV Show',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BMjg2NmM0MTEtYWY2Yy00NmFlLTllNTMtMjVkZjEwMGVlNzdjXkEyXkFqcGc@._V1_.jpg',
    status: 'Watching',
    rating: 8.7,
    genre: ['Sci-Fi', 'Horror', 'Drama'],
    releaseYear: 2016,
    synopsis: 'When a young boy disappears, his mother, a police chief, and his friends must confront terrifying supernatural forces in order to get him back.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 8 }, (_, i) => ({ episodeNumber: i + 1, title: `Chapter ${i + 1}: The Vanishing of Will Byers`, watched: true }))},
      { seasonNumber: 2, episodes: Array.from({ length: 9 }, (_, i) => ({ episodeNumber: i + 1, title: `Chapter ${i + 1}: MADMAX`, watched: true }))},
      { seasonNumber: 3, episodes: Array.from({ length: 8 }, (_, i) => ({ episodeNumber: i + 1, title: `Chapter ${i + 1}: Suzie, Do You Copy?`, watched: true }))},
      { seasonNumber: 4, episodes: Array.from({ length: 9 }, (_, i) => ({ episodeNumber: i + 1, title: `Chapter ${i + 1}: The Hellfire Club`, watched: false }))},
    ]
  },
  {
    id: '34',
    title: 'The Office (US)',
    type: 'TV Show',
    coverImage: 'https://upload.wikimedia.org/wikipedia/en/5/58/TheOffice_S7_DVD.jpg',
    status: 'Completed',
    rating: 9.0,
    genre: ['Comedy', 'Sitcom'],
    releaseYear: 2005,
    synopsis: 'A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 6 }, (_, i) => ({ episodeNumber: i + 1, title: `S1E${i + 1}`, watched: true }))},
      { seasonNumber: 2, episodes: Array.from({ length: 22 }, (_, i) => ({ episodeNumber: i + 1, title: `S2E${i + 1}`, watched: true }))},
      { seasonNumber: 3, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S3E${i + 1}`, watched: true }))},
      { seasonNumber: 4, episodes: Array.from({ length: 19 }, (_, i) => ({ episodeNumber: i + 1, title: `S4E${i + 1}`, watched: true }))},
      { seasonNumber: 5, episodes: Array.from({ length: 28 }, (_, i) => ({ episodeNumber: i + 1, title: `S5E${i + 1}`, watched: true }))},
      { seasonNumber: 6, episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `S6E${i + 1}`, watched: true }))},
      { seasonNumber: 7, episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `S7E${i + 1}`, watched: true }))},
      { seasonNumber: 8, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `S8E${i + 1}`, watched: true }))},
      { seasonNumber: 9, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S9E${i + 1}`, watched: true }))},
    ]
  },
  {
    id: '35',
    title: 'Friends',
    type: 'TV Show',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BOTU2YmM5ZjctOGVlMC00YTczLTljM2MtYjhlNGI5YWMyZjFkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    status: 'Completed',
    rating: 8.9,
    genre: ['Comedy', 'Sitcom', 'Romance'],
    releaseYear: 1994,
    synopsis: 'Follows the personal and professional lives of six twenty- to thirty-something-year-old friends living in Manhattan.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `S01E${i + 1}`, watched: true })) },
      { seasonNumber: 2, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `S02E${i + 1}`, watched: true })) },
      { seasonNumber: 3, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S03E${i + 1}`, watched: true })) },
      { seasonNumber: 4, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `S04E${i + 1}`, watched: true })) },
      { seasonNumber: 5, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `S05E${i + 1}`, watched: true })) },
      { seasonNumber: 6, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `S06E${i + 1}`, watched: true })) },
      { seasonNumber: 7, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `S07E${i + 1}`, watched: true })) },
      { seasonNumber: 8, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `S08E${i + 1}`, watched: true })) },
      { seasonNumber: 9, episodes: Array.from({ length: 24 }, (_, i) => ({ episodeNumber: i + 1, title: `S09E${i + 1}`, watched: true })) },
      { seasonNumber: 10, episodes: Array.from({ length: 18 }, (_, i) => ({ episodeNumber: i + 1, title: `S10E${i + 1}`, watched: true })) },
    ]
  },
  {
    id: '36',
    title: 'Arcane',
    type: 'Anime',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BYmU5OWM5ZTAtNjUzOC00NmUyLTgyOWMtMjlkNjdlMDAzMzU1XkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_FMjpg_UX1000_.jpg',
    status: 'Plan to Watch',
    rating: 9.0,
    genre: ['Animation', 'Action', 'Sci-Fi', 'Steampunk'],
    releaseYear: 2021,
    synopsis: 'Set in the utopian region of Piltover and the oppressed underground of Zaun, the story follows the origins of two iconic League of Legends champions-and the power that will tear them apart.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 9 }, (_, i) => ({ episodeNumber: i + 1, title: `S1E${i + 1}`, watched: false }))},
    ]
  },
  {
    id: '37',
    title: 'The Witcher',
    type: 'TV Show',
    coverImage: 'https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p17580215_b_v13_ab.jpg',
    status: 'Watching',
    rating: 8.2,
    genre: ['Action', 'Adventure', 'Fantasy'],
    releaseYear: 2019,
    synopsis: 'Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 8 }, (_, i) => ({ episodeNumber: i + 1, title: `S1E${i + 1}`, watched: true }))},
      { seasonNumber: 2, episodes: Array.from({ length: 8 }, (_, i) => ({ episodeNumber: i + 1, title: `S2E${i + 1}`, watched: true }))},
      { seasonNumber: 3, episodes: Array.from({ length: 8 }, (_, i) => ({ episodeNumber: i + 1, title: `S3E${i + 1}`, watched: false }))},
    ]
  },
  {
    id: '38',
    title: 'Black Mirror',
    type: 'TV Show',
    coverImage: 'https://m.media-amazon.com/images/M/MV5BODcxMWI2NDMtYTc3NC00OTZjLWFmNmUtM2NmY2I1ODkxYzczXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    status: 'On Hold',
    rating: 8.8,
    genre: ['Sci-Fi', 'Drama', 'Thriller'],
    releaseYear: 2011,
    synopsis: 'An anthology series exploring a twisted, high-tech multiverse where humanity\'s greatest innovations and darkest instincts collide.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 3 }, (_, i) => ({ episodeNumber: i + 1, title: `S1E${i + 1}`, watched: true }))},
      { seasonNumber: 2, episodes: Array.from({ length: 4 }, (_, i) => ({ episodeNumber: i + 1, title: `S2E${i + 1}`, watched: true }))},
      { seasonNumber: 3, episodes: Array.from({ length: 6 }, (_, i) => ({ episodeNumber: i + 1, title: `S3E${i + 1}`, watched: true }))},
      { seasonNumber: 4, episodes: Array.from({ length: 6 }, (_, i) => ({ episodeNumber: i + 1, title: `S4E${i + 1}`, watched: false }))},
      { seasonNumber: 5, episodes: Array.from({ length: 3 }, (_, i) => ({ episodeNumber: i + 1, title: `S5E${i + 1}`, watched: false }))},
    ]
  },
  {
    id: '39',
    title: 'Avatar: The Last Airbender',
    type: 'Anime',
    coverImage: 'https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p186109_b_v8_aa.jpg',
    status: 'Completed',
    rating: 9.3,
    genre: ['Animation', 'Action', 'Adventure', 'Fantasy'],
    releaseYear: 2005,
    synopsis: 'In a war-torn world of elemental magic, a young boy reawakens to undertake a dangerous mystic quest to fulfill his destiny as the Avatar, and bring peace to the world.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 20 }, (_, i) => ({ episodeNumber: i + 1, title: `Book One: Water - Chapter ${i + 1}`, watched: true })) },
      { seasonNumber: 2, episodes: Array.from({ length: 20 }, (_, i) => ({ episodeNumber: i + 1, title: `Book Two: Earth - Chapter ${i + 1}`, watched: true })) },
      { seasonNumber: 3, episodes: Array.from({ length: 21 }, (_, i) => ({ episodeNumber: i + 1, title: `Book Three: Fire - Chapter ${i + 1}`, watched: true })) },
    ]
  },
  {
    id: '40',
    title: 'Chernobyl',
    type: 'TV Show',
    coverImage: 'https://resizing.flixster.com/o66DBowUV16A1lfuWxnEacaYraA=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p16686729_b_h8_ad.jpg',
    status: 'Completed',
    rating: 9.4,
    genre: ['Drama', 'History', 'Thriller'],
    releaseYear: 2019,
    synopsis: 'In April 1986, an explosion at the Chernobyl nuclear power plant in the Union of Soviet Socialist Republics becomes one of the world\'s worst man-made catastrophes.',
    seasons: [
      { seasonNumber: 1, episodes: Array.from({ length: 5 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, watched: true }))},
    ]
  },
  {
    id: '41',
    title: 'Wednesday',
    type: 'TV Show',
    coverImage: 'https://images.justwatch.com/poster/301078631/s718/wednesday.jpg',
    status: 'Plan to Watch',
    rating: 8.1,
    genre: ['Comedy', 'Crime', 'Fantasy'],
    releaseYear: 2022,
    synopsis: "A sleuthing, supernaturally infused mystery charting Wednesday Addams' years as a student at Nevermore Academy. Wednesday's attempts to master her emerging psychic ability, thwart a monstrous killing spree that has terrorized the local town, and solve the supernatural mystery that embroiled her parents 25 years ago — all while navigating her new and very tangled relationships at Nevermore.",
    seasons: [
      { 
        seasonNumber: 1, 
        episodes: [
            { episodeNumber: 1, title: "Wednesday's Child Is Full of Woe", watched: false },
            { episodeNumber: 2, title: "Woe Is the Loneliest Number", watched: false },
            { episodeNumber: 3, title: "Friend or Woe", watched: false },
            { episodeNumber: 4, title: "Woe What a Night", watched: false },
            { episodeNumber: 5, title: "You Reap What You Woe", watched: false },
            { episodeNumber: 6, title: "Quid Pro Woe", watched: false },
            { episodeNumber: 7, title: "If You Don't Woe Me by Now", watched: false },
            { episodeNumber: 8, title: "A Murder of Woes", watched: false }
        ]
      },
      { 
        seasonNumber: 2, 
        episodes: [
            { episodeNumber: 1, title: "Here We Woe Again", watched: false },
            { episodeNumber: 2, title: "A Woe in the Family", watched: false },
            { episodeNumber: 3, title: "Woe-cation", watched: false },
            { episodeNumber: 4, title: "The Woe of the Worlds", watched: false },
            { episodeNumber: 5, title: "Woe-ver and Out", watched: false },
            { episodeNumber: 6, "title": "I Know Woe You Did Last Summer", watched: false },
            { episodeNumber: 7, title: "A Woe from the Past", watched: false },
            { episodeNumber: 8, title: "The End of Woe", watched: false }
        ]
      },
    ]
  },
  {
    id: '42',
    title: 'Quantum Echoes',
    type: 'TV Show',
    coverImage: 'https://img.itch.zone/aW1nLzE3MjExNTM1LnBuZw==/original/yaMoAR.png',
    status: 'Plan to Watch',
    genre: ['Sci-Fi', 'Mystery', 'Thriller'],
    releaseYear: 2024,
    synopsis: 'A team of scientists discovers a way to receive echoes from the future, but the cryptic messages they receive foretell a catastrophic event. They must decipher the warnings and prevent a disaster they only have glimpses of.',
    seasons: [
      { 
        seasonNumber: 1, 
        episodes: Array.from({ length: 8 }, (_, i) => ({ episodeNumber: i + 1, title: `Fragment ${i + 1}`, watched: false }))
      },
    ]
  },
  {
    id: '43',
    title: 'The Crimson Crown',
    type: 'TV Show',
    coverImage: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1345041697i/8069828.jpg',
    status: 'Plan to Watch',
    genre: ['Fantasy', 'Political Drama', 'Action'],
    releaseYear: 2025,
    synopsis: 'In a realm where magic is tied to bloodlines, a commoner with no noble lineage mysteriously develops powerful abilities, challenging the centuries-old monarchy and igniting a civil war.',
    seasons: [
      { 
        seasonNumber: 1, 
        episodes: Array.from({ length: 10 }, (_, i) => ({ episodeNumber: i + 1, title: `Decree ${i + 1}`, watched: false }))
      },
    ]
  },
  {
    id: '44',
    title: 'Solaris Station',
    type: 'TV Show',
    coverImage: 'https://resizing.flixster.com/q7aU_ptcYgSj1_APCC6QA_Sl76k=/206x305/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30452_p_v8_at.jpg',
    status: 'Plan to Watch',
    genre: ['Sci-Fi', 'Drama', 'Psychological'],
    releaseYear: 2024,
    synopsis: 'The small crew of an isolated deep-space station orbiting a mysterious planet begins to experience strange psychological phenomena, forcing them to question their reality and their sanity.',
    seasons: [
      { 
        seasonNumber: 1, 
        episodes: Array.from({ length: 6 }, (_, i) => ({ episodeNumber: i + 1, title: `Cycle ${i + 1}`, watched: false }))
      },
    ]
  }
];







    

    
