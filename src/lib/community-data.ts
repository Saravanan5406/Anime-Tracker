
export type User = {
  uid: string;
  name: string;
  avatar?: string;
};

export type Reply = {
  id: string; // Firestore document ID
  author: User;
  content: string;
  timestamp: number;
};

export type Thread = {
  id: string; // Firestore document ID
  title: string;
  author: User;
  category: string;
  content: string;
  replies: Reply[]; // This will be a subcollection, but can be fetched together
  likes: number;
  lastActivity: number;
  likedBy?: string[]; // Array of user UIDs who liked the thread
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
// This mock data is now for reference, the app will use Firestore
export const mockThreads: Thread[] = [];

export const mockClubs: Club[] = [
    { id: 1, name: "Jujutsu Kaisen Sorcerers", image: "https://www.hindustantimes.com/ht-img/img/2023/04/03/550x309/jujutsu-kaisen-anime-manga-wallpaper_1680515166112_1680515178489_1680515178489.jpg", memberCount: 12500, members: [users.gojo, users.itadori, users.nobara, users.scifi] },
    { id: 2, name: "Attack on Titan Survey Corps", image: "https://wallpapers.com/images/featured/attack-on-titan-pictures-uk5xzd7go5nb00sj.jpg", memberCount: 23400, members: [users.eren, users.mikasa, users.levi, users.armin, users.cozy] },
    { id: 3, name: "One Piece Straw Hat Crew", image: "https://static.toiimg.com/thumb/msid-122851849,width-1280,height-720,resizemode-4/122851849.jpg", memberCount: 45800, members: [users.luffy, users.zoro, users.nami, users.sanji] },
];
