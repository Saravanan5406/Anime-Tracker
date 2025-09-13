
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, Pencil, ThumbsUp } from "lucide-react";

const mockThreads = [
  {
    id: 1,
    title: "What are your predictions for the final season of Attack on Titan?",
    author: "ErenFan99",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    replies: 42,
    likes: 120,
    lastActivity: "2 hours ago",
    category: "Attack on Titan",
  },
  {
    id: 2,
    title: "Who is the best-written character in Jujutsu Kaisen and why is it Gojo?",
    author: "GojoSatoru",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    replies: 89,
    likes: 350,
    lastActivity: "5 hours ago",
    category: "Jujutsu Kaisen",
  },
  {
    id: 3,
    title: "One Piece: Is the Wano arc the best one yet?",
    author: "StrawHatLuffy",
    avatar: "https://i.pravatar.cc/150?u=a04258114e29026702d",
    replies: 156,
    likes: 540,
    lastActivity: "1 day ago",
    category: "One Piece",
  },
  {
    id: 4,
    title: "Best slice-of-life anime to watch after a long day?",
    author: "CozyVibes",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d",
    replies: 67,
    likes: 210,
    lastActivity: "3 days ago",
    category: "General Discussion",
  },
  {
    id: 5,
    title: "Cyber-Odyssey plot hole or brilliant foreshadowing?",
    author: "SciFiNerd",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026708d",
    replies: 23,
    likes: 75,
    lastActivity: "4 days ago",
    category: "Cyber-Odyssey",
  },
];

export default function CommunityPage() {
  return (
    <div className="container mx-auto space-y-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight font-headline">Community Hub</h1>
            <p className="text-muted-foreground">
                Discuss your favorite shows, share theories, and connect with other fans.
            </p>
        </div>
        <Button>
          <Pencil className="mr-2 h-4 w-4" />
          Start a New Discussion
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Latest Discussions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="flex flex-col">
            {mockThreads.map((thread, index) => (
              <div key={thread.id}>
                <div className="flex items-start p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                  <Avatar className="h-10 w-10 border mr-4">
                    <AvatarImage src={thread.avatar} alt={thread.author} />
                    <AvatarFallback>{thread.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-grow">
                    <p className="font-semibold text-foreground hover:underline">
                      {thread.title}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <span>Started by <span className="font-medium text-foreground">{thread.author}</span> in <span className="font-medium text-foreground">{thread.category}</span></span>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground ml-4 shrink-0">
                     <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        <span>{thread.replies}</span>
                     </div>
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{thread.likes}</span>
                     </div>
                     <div className="w-24 text-right">
                        <span>{thread.lastActivity}</span>
                     </div>
                  </div>
                </div>
                {index < mockThreads.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
