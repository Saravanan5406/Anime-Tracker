
export type User = {
  uid: string;
  name: string;
  avatar?: string;
};

export type Reply = {
  id: number;
  author: User;
  content: string;
  timestamp: number;
};

export type Thread = {
  id: number;
  title: string;
  author: User;
  category: string;
  content: string;
  replies: Reply[];
  likes: number;
  lastActivity: number;
};

export type Club = {
  id: number;
  name: string;
  image: string;
  memberCount: number;
  members: User[];
};

const users = {
  eren: { uid: 'user-eren-abc', name: "ErenFan99", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d" },
  gojo: { uid: 'user-gojo-def', name: "GojoSatoru", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  luffy: { uid: 'user-luffy-ghi', name: "StrawHatLuffy", avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d" },
  cozy: { uid: 'user-cozy-jkl', name: "CozyVibes", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d" },
  scifi: { uid: 'user-scifi-mno', name: "SciFiNerd", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026708d" },
  mikasa: { uid: 'user-mikasa-pqr', name: "MikasaAckerman", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026025e" },
  levi: { uid: 'user-levi-stu', name: "CaptainLevi", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026026f" },
  zoro: { uid: 'user-zoro-jkl', name: "ZoroTheSwordsman", avatar: "https://i.pravatar.cc/150?u=user-zoro" },
  nami: { uid: 'user-nami-mno', name: "CatBurglarNami", avatar: "https://i.pravatar.cc/150?u=user-nami" },
  sanji: { uid: 'user-sanji-pqr', name: "BlackLegSanji", avatar: "https://i.pravatar.cc/150?u=user-sanji" },
  itadori: { uid: 'user-itadori-stu', name: "YujiItadori", avatar: "https://i.pravatar.cc/150?u=user-itadori" },
  nobara: { uid: 'user-nobara-vwx', name: "NobaraKugisaki", avatar: "https://i.pravatar.cc/150?u=user-nobara" },
  armin: { uid: 'user-armin-yza', name: "ArminAlert", avatar: "https://i.pravatar.cc/150?u=user-armin" },
};

// Timestamps are now numbers (milliseconds since epoch)
export const mockThreads: Thread[] = [
  {
    id: 1,
    title: "What are your predictions for the final season of Attack on Titan?",
    author: users.eren,
    category: "Attack on Titan",
    content: "With the manga finished, I'm curious how the anime will adapt the final arc. What are everyone's hopes and predictions? No manga spoilers beyond what the anime has already shown, please!",
    likes: 120,
    lastActivity: Date.now() - 2 * 60 * 60 * 1000, // 2 hours ago
    replies: [
      { id: 1, author: users.mikasa, content: "I just hope my favorite characters get a peaceful ending, but I know that's asking for too much in this series.", timestamp: Date.now() - 1 * 60 * 60 * 1000 },
      { id: 2, author: users.levi, content: "It's all about the mission. Personal feelings don't matter. The ending will be what it needs to be.", timestamp: Date.now() - 30 * 60 * 1000 },
    ],
  },
  {
    id: 2,
    title: "Who is the best-written character in Jujutsu Kaisen and why is it Gojo?",
    author: users.gojo,
    category: "Jujutsu Kaisen",
    content: "Let's be real, Satoru Gojo is the GOAT. His powers are insane, his personality is top-tier, and he's just effortlessly cool. Anyone disagree? (You're wrong, but I'll hear you out).",
    likes: 350,
    lastActivity: Date.now() - 5 * 60 * 60 * 1000, // 5 hours ago
    replies: [],
  },
  {
    id: 3,
    title: "One Piece: Is the Wano arc the best one yet?",
    author: users.luffy,
    category: "One Piece",
    content: "Wano has been incredible! The animation, the fights, the story... it's peak One Piece for me. What do you all think? How does it stack up against Enies Lobby or Marineford?",
    likes: 540,
    lastActivity: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1 day ago
    replies: [],
  },
  {
    id: 4,
    title: "Best slice-of-life anime to watch after a long day?",
    author: users.cozy,
    category: "General Discussion",
    content: "I need some recommendations for a cozy, relaxing slice-of-life anime. Something like 'Natsume's Book of Friends' or 'Flying Witch'. What are your go-to comfort shows?",
    likes: 210,
    lastActivity: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 days ago
    replies: [],
  },
  {
    id: 5,
    title: "Cyber-Odyssey plot hole or brilliant foreshadowing?",
    author: users.scifi,
    category: "Cyber-Odyssey",
    content: "In episode 6 of Cyber-Odyssey, the protagonist mentions something that seems to contradict the events of episode 2. Is this a plot hole, or do you think it's a clever hint at something bigger? Let's discuss.",
    likes: 75,
    lastActivity: Date.now() - 4 * 24 * 60 * 60 * 1000, // 4 days ago
    replies: [],
  },
];

export const mockClubs: Club[] = [
    { id: 1, name: "Jujutsu Kaisen Sorcerers", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoWv_H-nTGf3hFpTRv10VpTz3P_mD6E0g_GjCg6hKz2A3o4i5bYp2fM_Wd4G9T_k7R5l9p4Q_f_XvX_w_wX5l9Q_Y_zXw", memberCount: 12500, members: [users.gojo, users.itadori, users.nobara, users.scifi] },
    { id: 2, name: "Attack on Titan Survey Corps", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfYb_u1kH1f1p_m_cZ3_tX_s8Z_wX_w_w_wX_wX_w_w_wX_wX_w_wX_wX_wX_wX_wX_w_w_wX_wX_wX_wX_wX_w_w", memberCount: 23400, members: [users.eren, users.mikasa, users.levi, users.armin, users.cozy] },
    { id: 3, name: "One Piece Straw Hat Crew", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfYb_u1kH1f1p_m_cZ3_tX_s8Z_wX_w_w_wX_wX_w_wX_wX_w_w_wX_wX_wX_wX_wX_w_wX_wX_w_wX_wX_wX_w_w", memberCount: 45800, members: [users.luffy, users.zoro, users.nami, users.sanji] },
];
