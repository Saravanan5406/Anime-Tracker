
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, Pencil, ThumbsUp, Trash2, Users } from "lucide-react";
import type { Thread, Club } from '@/lib/community-data';
import { formatDistanceToNow } from 'date-fns';
import { auth } from '@/lib/firebase';
import type { User as FirebaseUser } from 'firebase/auth';
import { cn, getInitials } from '@/lib/utils';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { ClubMembersDialog } from '@/components/club-members-dialog';
import { getThreads, deleteThread, toggleLikeThread, getClubs, toggleClubMembership, getJoinedClubIds } from '@/lib/firebase-service';

function formatRelativeTime(timestamp: number) {
    if (isNaN(timestamp)) {
        return '';
    }
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
}

export default function CommunityPage() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [likedThreads, setLikedThreads] = useState<string[]>([]);
  const [joinedClubs, setJoinedClubs] = useState<string[]>([]);
  const { toast } = useToast();
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [isMembersDialogOpen, setIsMembersDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(currentUser => {
      setUser(currentUser);
       if (currentUser) {
        getJoinedClubIds(currentUser.uid).then(setJoinedClubs);
      }
    });
    return () => unsubscribe();
  }, []);
  
  useEffect(() => {
    async function fetchData() {
        setLoading(true);
        const [threadsData, clubsData] = await Promise.all([getThreads(), getClubs()]);
        setThreads(threadsData);
        setClubs(clubsData);
        
        // Extract liked threads for the current user
        if (user) {
            const userLikedThreads = threadsData.filter(t => t.likedBy?.includes(user.uid)).map(t => t.id);
            setLikedThreads(userLikedThreads);
        }
        setLoading(false);
    }
    fetchData();
  }, [user]);


  const handleDeleteThread = async (threadId: string) => {
    const threadToDelete = threads.find(t => t.id === threadId);
    if (!threadToDelete || !user || user.uid !== threadToDelete.author.uid) return;

    try {
        await deleteThread(threadId);
        setThreads(prev => prev.filter(t => t.id !== threadId));
        toast({
            title: "Discussion Deleted",
            description: "Your post has been successfully removed.",
        });
    } catch (error) {
        console.error("Error deleting thread:", error);
        toast({
            title: "Error",
            description: "Could not delete the discussion. Please try again.",
            variant: "destructive",
        });
    }
  };

  const handleLike = async (threadId: string) => {
    if (!user) {
         toast({
            title: "Authentication Required",
            description: "You must be logged in to like a post.",
            variant: "destructive",
        });
        return;
    };

    const isLiked = likedThreads.includes(threadId);
    
    // Optimistic UI update
    setLikedThreads(prev => isLiked ? prev.filter(id => id !== threadId) : [...prev, threadId]);
    setThreads(prevThreads => prevThreads.map(thread => 
        thread.id === threadId 
            ? { ...thread, likes: thread.likes + (isLiked ? -1 : 1) } 
            : thread
    ));

    try {
        await toggleLikeThread(threadId, user.uid);
    } catch (error) {
        // Revert UI on error
        setLikedThreads(prev => isLiked ? [...prev, threadId] : prev.filter(id => id !== threadId));
        setThreads(prevThreads => prevThreads.map(thread => 
            thread.id === threadId 
                ? { ...thread, likes: thread.likes + (isLiked ? 1 : -1) } 
                : thread
        ));
        toast({
            title: "Error",
            description: "Could not update like status. Please try again.",
            variant: "destructive",
        });
    }
  };
  
   const handleToggleClubMembership = async (clubId: string, clubName: string) => {
    if (!user) {
        toast({
            title: "Please log in",
            description: "You need to be logged in to join a club.",
            variant: "destructive"
        });
        return;
    }

    const isJoined = joinedClubs.includes(clubId);

    // Optimistic UI update
    setJoinedClubs(prev => isJoined ? prev.filter(id => id !== clubId) : [...prev, clubId]);
     setClubs(prevClubs => prevClubs.map(club => 
        club.id === clubId 
            ? { ...club, memberCount: club.memberCount + (isJoined ? -1 : 1) } 
            : club
    ));


    try {
        const joined = await toggleClubMembership(clubId, user.uid);
        toast({
            title: joined ? "Successfully Joined!" : "Unfollowed Club",
            description: joined ? `You are now a member of ${clubName}.` : `You are no longer a member of ${clubName}.`,
        });
    } catch (error) {
         // Revert UI on error
        setJoinedClubs(prev => isJoined ? [...prev, clubId] : prev.filter(id => id !== clubId));
        setClubs(prevClubs => prevClubs.map(club => 
            club.id === clubId 
                ? { ...club, memberCount: club.memberCount + (isJoined ? 1 : -1) } 
                : club
        ));
        toast({
            title: "Error",
            description: "Could not update your membership. Please try again.",
            variant: "destructive"
        });
    }
  };


  const handleViewMembers = (e: React.MouseEvent, club: Club) => {
    e.preventDefault();
    setSelectedClub(club);
    setIsMembersDialogOpen(true);
  };


  if (loading) {
    return (
      <div className="container mx-auto space-y-8 py-8 text-center">
        <p>Loading community hub...</p>
      </div>
    );
  }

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
                            disabled={!user}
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
            {threads.length > 0 ? (
              threads.map((thread, index) => (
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
                          <span>{thread.repliesCount || 0}</span>
                      </div>
                       <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleLike(thread.id as string)} 
                        disabled={!user}
                        className="flex items-center gap-2"
                      >
                          <ThumbsUp className={cn("h-4 w-4", likedThreads.includes(thread.id as string) && "fill-current text-primary")} />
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
                            onClick={() => handleDeleteThread(thread.id as string)}
                        >
                            <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                    )}
                  </div>
                {index < threads.length - 1 && <Separator />}
              </div>
            ))
            ) : (
                <div className="text-center text-muted-foreground py-10">
                    <p>No discussions have been started yet.</p>
                    <Button variant="link" asChild><Link href="/community/new">Be the first to start one!</Link></Button>
                </div>
            )}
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
