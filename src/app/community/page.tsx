
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, Pencil, ThumbsUp, Trash2 } from "lucide-react";
import { mockThreads, type Thread } from '@/lib/community-data';
import { formatDistanceToNow } from 'date-fns';
import { auth } from '@/lib/firebase';
import type { User as FirebaseUser } from 'firebase/auth';

const USER_THREADS_KEY = 'user-created-threads';

function formatRelativeTime(timestamp: number) {
    if (isNaN(timestamp)) {
        return '';
    }
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
}

export default function CommunityPage() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(currentUser => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const storedThreadsString = localStorage.getItem(USER_THREADS_KEY);
    const storedThreads = storedThreadsString ? JSON.parse(storedThreadsString) as Thread[] : [];
    
    // Combine mock threads and user-created threads
    const allThreads = [...storedThreads, ...mockThreads];

    // Update like counts from localStorage
    const updatedThreads = allThreads.map(thread => {
        const storedReplies = localStorage.getItem(`thread-${thread.id}-replies`);
        const replies = storedReplies ? JSON.parse(storedReplies) : thread.replies;
        const storedLikes = localStorage.getItem(`thread-${thread.id}-likes`);
        if (storedLikes) {
            return { ...thread, likes: JSON.parse(storedLikes), replies };
        }
        return { ...thread, replies };
    }).sort((a, b) => b.lastActivity - a.lastActivity); // Sort by most recent activity

    setThreads(updatedThreads);
  }, []);

  const handleDeleteThread = (threadId: number) => {
    // In a real app, this would be an API call.
    // For now, we update localStorage and state.
    
    // Remove from component state
    const updatedThreads = threads.filter(t => t.id !== threadId);
    setThreads(updatedThreads);

    // Remove from localStorage if it's a user-created thread
    const storedThreadsString = localStorage.getItem(USER_THREADS_KEY);
    if (storedThreadsString) {
        let storedThreads = JSON.parse(storedThreadsString) as Thread[];
        const newStoredThreads = storedThreads.filter(t => t.id !== threadId);
        if (newStoredThreads.length < storedThreads.length) {
          localStorage.setItem(USER_THREADS_KEY, JSON.stringify(newStoredThreads));
        }
    }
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
                      <AvatarFallback>{thread.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                     <Link href={`/community/${thread.id}`} className="block hover:bg-muted/50 transition-colors -m-4 p-4">
                      <p className="font-semibold text-foreground hover:underline">
                        {thread.title}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <span>Started by <span className="font-medium text-foreground">{thread.author.name}</span> in <span className="font-medium text-foreground">{thread.category}</span></span>
                      </div>
                      </Link>
                    </div>
                    <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground ml-4 shrink-0">
                      <div className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          <span>{thread.replies.length}</span>
                      </div>
                        <div className="flex items-center gap-2">
                          <ThumbsUp className="h-4 w-4" />
                          <span>{thread.likes}</span>
                      </div>
                      <div className="w-24 text-right">
                          <span>{formatRelativeTime(thread.lastActivity)}</span>
                      </div>
                    </div>
                     {user && user.uid === thread.author.uid && (
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="ml-4 shrink-0"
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
    </div>
  );
}
