
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, Pencil, ThumbsUp, Trash2, Users } from "lucide-react";
import { mockThreads, type Thread, mockClubs, type Club } from '@/lib/community-data';
import { formatDistanceToNow } from 'date-fns';
import { auth } from '@/lib/firebase';
import type { User as FirebaseUser } from 'firebase/auth';
import { cn, getInitials } from '@/lib/utils';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { ClubMembersDialog } from '@/components/club-members-dialog';

const USER_THREADS_KEY = 'user-created-threads';
const LIKED_THREADS_KEY = 'user-liked-threads';
const JOINED_CLUBS_KEY = 'user-joined-clubs';

function formatRelativeTime(timestamp: number) {
    if (isNaN(timestamp)) {
        return '';
    }
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
}

export default function CommunityPage() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [clubs, setClubs] = useState<Club[]>(mockClubs);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [likedThreads, setLikedThreads] = useState<number[]>([]);
  const [joinedClubs, setJoinedClubs] = useState<number[]>([]);
  const { toast } = useToast();
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [isMembersDialogOpen, setIsMembersDialogOpen] = useState(false);


  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(currentUser => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // Load threads
    const storedThreadsString = localStorage.getItem(USER_THREADS_KEY);
    const storedThreads = storedThreadsString ? JSON.parse(storedThreadsString) as Thread[] : [];
    const allThreads = [...storedThreads, ...mockThreads];

    // Load liked status for the user
    const likedThreadsString = localStorage.getItem(LIKED_THREADS_KEY);
    const userLikedThreads = likedThreadsString ? JSON.parse(likedThreadsString) as number[] : [];
    setLikedThreads(userLikedThreads);
    
    // Load joined clubs
    const joinedClubsString = localStorage.getItem(JOINED_CLUBS_KEY);
    if (joinedClubsString) {
        setJoinedClubs(JSON.parse(joinedClubsString));
    }


    // Update like counts from localStorage for each thread
    const updatedThreads = allThreads.map(thread => {
        const storedReplies = localStorage.getItem(`thread-${thread.id}-replies`);
        const replies = storedReplies ? JSON.parse(storedReplies) : thread.replies;
        
        const storedLikes = localStorage.getItem(`thread-${thread.id}-likes`);
        const likes = storedLikes ? JSON.parse(storedLikes) : thread.likes;
        
        const author = thread.author;
        if (user && thread.author.uid === user.uid) {
            author.name = user.displayName || 'Anonymous';
            author.avatar = user.photoURL || undefined;
        }

        return { ...thread, likes, replies, author };
    }).sort((a, b) => b.lastActivity - a.lastActivity);

    setThreads(updatedThreads);
  }, [user]);
  
  const updateLocalStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };


  const handleDeleteThread = (threadId: number) => {
    const updatedThreads = threads.filter(t => t.id !== threadId);
    setThreads(updatedThreads);

    const storedThreadsString = localStorage.getItem(USER_THREADS_KEY);
    if (storedThreadsString) {
        let storedThreads = JSON.parse(storedThreadsString) as Thread[];
        const newStoredThreads = storedThreads.filter(t => t.id !== threadId);
        if (newStoredThreads.length < storedThreads.length) {
          localStorage.setItem(USER_THREADS_KEY, JSON.stringify(newStoredThreads));
          localStorage.removeItem(`thread-${threadId}-replies`);
          localStorage.removeItem(`thread-${threadId}-likes`);
        }
    }
  };

  const handleLike = (threadId: number) => {
    if (!user) return; // Prevent liking if not logged in

    const isLiked = likedThreads.includes(threadId);
    let newLikedThreads;
    
    // Update thread like count in state
    const updatedThreads = threads.map(thread => {
      if (thread.id === threadId) {
        const newLikes = isLiked ? thread.likes - 1 : thread.likes + 1;
        updateLocalStorage(`thread-${thread.id}-likes`, newLikes);
        return { ...thread, likes: newLikes };
      }
      return thread;
    });
    setThreads(updatedThreads);

    if (isLiked) {
      // Unlike
      newLikedThreads = likedThreads.filter(id => id !== threadId);
    } else {
      // Like
      newLikedThreads = [...likedThreads, threadId];
    }

    setLikedThreads(newLikedThreads);
    updateLocalStorage(LIKED_THREADS_KEY, newLikedThreads);
  };
  
   const handleToggleClubMembership = (clubId: number, clubName: string) => {
    const isJoined = joinedClubs.includes(clubId);
    let newJoinedClubs;

    if (isJoined) {
        // Unfollow
        newJoinedClubs = joinedClubs.filter(id => id !== clubId);
        toast({
            title: "Unfollowed Club",
            description: `You are no longer a member of ${clubName}.`,
        });
    } else {
        // Join
        newJoinedClubs = [...joinedClubs, clubId];
        toast({
            title: "Successfully Joined!",
            description: `You are now a member of ${clubName}.`,
        });
    }

    setJoinedClubs(newJoinedClubs);
    updateLocalStorage(JOINED_CLUBS_KEY, newJoinedClubs);
  };

  const handleViewMembers = (e: React.MouseEvent, club: Club) => {
    e.preventDefault();
    setSelectedClub(club);
    setIsMembersDialogOpen(true);
  };


  return (
    <div className="container mx-auto space-y-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight font-headline">Community Hub</h1>
            <p className="text-muted-foreground">
                Discuss your favorite shows, share theories, and connect with other fans.
            </p>
        </div>
        <Button asChild>
          <Link href="/community/new">
            <Pencil className="mr-2 h-4 w-4" />
            Start a New Discussion
          </Link>
        </Button>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-headline">Popular Clubs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map(club => (
                <Card key={club.id} className="overflow-hidden group">
                    <div className="relative h-32 w-full">
                        <Image src={club.image} alt={`${club.name} banner`} fill objectFit="cover" />
                        <div className="absolute inset-0 bg-black/50" />
                        <h3 className="absolute bottom-2 left-4 text-xl font-bold text-white">{club.name}</h3>
                    </div>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                <span>{club.memberCount.toLocaleString()} members</span>
                            </div>
                            <button onClick={(e) => handleViewMembers(e, club)} className="font-medium text-primary hover:underline">View Members</button>
                        </div>
                    </CardContent>
                    <CardFooter className="p-4">
                         <Button 
                            className="w-full" 
                            onClick={() => handleToggleClubMembership(club.id, club.name)}
                            variant={joinedClubs.includes(club.id) ? 'secondary' : 'default'}
                         >
                            {joinedClubs.includes(club.id) ? 'Unfollow' : 'Join Club'}
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Latest Discussions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="flex flex-col">
            {threads.map((thread, index) => (
              <div key={thread.id}>
                <div className="flex items-center p-4">
                    <Avatar className="h-10 w-10 border mr-4">
                      <AvatarImage src={thread.author.avatar} alt={thread.author.name} />
                      <AvatarFallback>{getInitials(thread.author.name)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                     <Link href={`/community/${thread.id}`} className="block hover:bg-muted/50 transition-colors -m-4 p-4 rounded-md">
                      <p className="font-semibold text-foreground hover:underline">
                        {thread.title}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <span>Started by <span className="font-medium text-foreground">{thread.author.name}</span> in <span className="font-medium text-foreground">{thread.category}</span></span>
                      </div>
                      </Link>
                    </div>
                    <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground ml-4 shrink-0">
                      <div className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          <span>{thread.replies.length}</span>
                      </div>
                       <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleLike(thread.id)} 
                        disabled={!user}
                        className="flex items-center gap-2"
                      >
                          <ThumbsUp className={cn("h-4 w-4", likedThreads.includes(thread.id) && "fill-current text-primary")} />
                          <span>{thread.likes}</span>
                      </Button>
                      <div className="w-24 text-right">
                          <span>{formatRelativeTime(thread.lastActivity)}</span>
                      </div>
                    </div>
                     {user && user.uid === thread.author.uid && (
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="ml-2 shrink-0"
                            onClick={() => handleDeleteThread(thread.id)}
                        >
                            <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                    )}
                  </div>
                {index < threads.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {selectedClub && (
        <ClubMembersDialog 
            club={selectedClub}
            isOpen={isMembersDialogOpen}
            onOpenChange={setIsMembersDialogOpen}
        />
      )}
    </div>
  );
}
