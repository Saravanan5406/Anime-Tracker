
'use client';

import { notFound, useParams, useRouter } from 'next/navigation';
import { mockThreads, type Thread, type Reply } from '@/lib/community-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MessageSquare, ThumbsUp, ArrowLeft, Trash2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { cn, getInitials } from '@/lib/utils';
import { auth } from '@/lib/firebase';
import type { User as FirebaseUser } from 'firebase/auth';
import { formatDistanceToNow } from 'date-fns';

const USER_THREADS_KEY = 'user-created-threads';
const LIKED_THREADS_KEY = 'user-liked-threads';

function formatRelativeTime(timestamp: number) {
    if (isNaN(timestamp)) {
        return '';
    }
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
}

export default function ThreadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? parseInt(params.id[0], 10) : parseInt(params.id, 10);

  const [thread, setThread] = useState<Thread | undefined>(undefined);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [newReply, setNewReply] = useState('');
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(currentUser => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // Load all threads from mock data and localStorage
    const storedThreadsString = localStorage.getItem(USER_THREADS_KEY);
    const storedThreads = storedThreadsString ? JSON.parse(storedThreadsString) as Thread[] : [];
    const allThreads = [...storedThreads, ...mockThreads];
    
    const foundThread = allThreads.find((t) => t.id === id);
    if (foundThread) {
      setThread(foundThread);
      
      // Load replies and likes from localStorage if they exist, otherwise use initial data
      const storedReplies = localStorage.getItem(`thread-${id}-replies`);
      setReplies(storedReplies ? JSON.parse(storedReplies) : (foundThread.replies || []));
      
      const storedLikes = localStorage.getItem(`thread-${id}-likes`);
      setLikes(storedLikes ? JSON.parse(storedLikes) : (foundThread.likes || 0));

      // Check if the user has liked this thread
      const likedThreadsString = localStorage.getItem(LIKED_THREADS_KEY);
      const likedThreads = likedThreadsString ? JSON.parse(likedThreadsString) as number[] : [];
      setIsLiked(likedThreads.includes(id));
    }
  }, [id]);
  
  const updateLocalStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };


  const handleLike = () => {
    let newLikes;
    const likedThreadsString = localStorage.getItem(LIKED_THREADS_KEY);
    const likedThreads = likedThreadsString ? JSON.parse(likedThreadsString) as number[] : [];

    if (isLiked) {
      // Unlike the post
      newLikes = likes - 1;
      const updatedLikedThreads = likedThreads.filter(threadId => threadId !== id);
      updateLocalStorage(LIKED_THREADS_KEY, updatedLikedThreads);
    } else {
      // Like the post
      newLikes = likes + 1;
      const updatedLikedThreads = [...likedThreads, id];
      updateLocalStorage(LIKED_THREADS_KEY, updatedLikedThreads);
    }
    
    setLikes(newLikes);
    setIsLiked(!isLiked);
    updateLocalStorage(`thread-${id}-likes`, newLikes);
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReply.trim() || !user) return;

    const newReplyObject: Reply = {
      id: replies.length + Date.now(), // mock id
      author: { 
        uid: user.uid,
        name: user.displayName || 'Anonymous', 
        avatar: user.photoURL || undefined
      },
      content: newReply,
      timestamp: Date.now(),
    };

    const updatedReplies = [...replies, newReplyObject];
    setReplies(updatedReplies);
    updateLocalStorage(`thread-${id}-replies`, updatedReplies);
    setNewReply('');
  }

  const handleDeleteThread = () => {
    if (!thread || !user || user.uid !== thread.author.uid) return;

    const storedThreadsString = localStorage.getItem(USER_THREADS_KEY);
    let storedThreads = storedThreadsString ? JSON.parse(storedThreadsString) : [];
    storedThreads = storedThreads.filter((t: Thread) => t.id !== thread.id);
    updateLocalStorage(USER_THREADS_KEY, storedThreads);
    
    // Also remove associated replies and likes
    localStorage.removeItem(`thread-${id}-replies`);
    localStorage.removeItem(`thread-${id}-likes`);

    router.push('/community');
  };

  const handleDeleteReply = (replyId: number) => {
    const updatedReplies = replies.filter(reply => reply.id !== replyId);
    setReplies(updatedReplies);
    updateLocalStorage(`thread-${id}-replies`, updatedReplies);
  };

  if (!thread) {
    // a notFound() call here causes a static build error. Return loading or skeleton.
    return (
        <div className="container mx-auto max-w-4xl space-y-8 py-8 text-center">
            <p>Loading thread...</p>
        </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl space-y-8 py-8">
       <div>
        <Button asChild variant="ghost">
          <Link href="/community">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Discussions
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-start gap-4 space-y-0">
          <Avatar className="h-12 w-12 border">
            <AvatarImage src={thread.author.avatar} alt={thread.author.name} />
            <AvatarFallback>{getInitials(thread.author.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl font-bold font-headline">{thread.title}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <span>Started by <span className="font-medium text-foreground">{thread.author.name}</span> in <span className="font-medium text-foreground">{thread.category}</span></span>
                </div>
              </div>
              {user && user.uid === thread.author.uid && (
                <Button variant="ghost" size="icon" onClick={handleDeleteThread}>
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90 leading-relaxed whitespace-pre-wrap">{thread.content}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-6 pt-4 border-t">
            <Button variant="ghost" size="sm" onClick={handleLike}>
              <ThumbsUp className={cn("mr-2 h-4 w-4", isLiked && "fill-current text-primary")} />
              {likes} Likes
            </Button>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span>{replies.length} Replies</span>
            </div>
             <span className="ml-auto">{formatRelativeTime(thread.lastActivity)}</span>
          </div>
        </CardContent>
      </Card>
      
      <Separator />

      <div className="space-y-6">
        <h2 className="text-xl font-bold">Replies</h2>
        {replies.map(reply => (
          <Card key={reply.id} className="bg-muted/50">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-3">
               <Avatar className="h-10 w-10 border">
                <AvatarImage src={reply.author.avatar} alt={reply.author.name} />
                <AvatarFallback>{getInitials(reply.author.name)}</AvatarFallback>
              </Avatar>
              <div className="flex-grow">
                 <div className="flex items-baseline justify-between">
                    <p className="font-semibold text-foreground">{reply.author.name}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-muted-foreground">{formatRelativeTime(reply.timestamp)}</p>
                      {user && user.uid === reply.author.uid && (
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleDeleteReply(reply.id)}>
                          <Trash2 className="h-3 w-3 text-red-500" />
                        </Button>
                      )}
                    </div>
                 </div>
                 <p className="text-sm text-foreground/90 mt-1">{reply.content}</p>
              </div>
            </CardHeader>
          </Card>
        ))}
         {replies.length === 0 && (
            <p className="text-muted-foreground text-center py-4">No replies yet. Be the first to comment!</p>
        )}
      </div>

      <Separator />

      <div>
        <h2 className="text-xl font-bold mb-4">Post a Reply</h2>
        <form onSubmit={handleReplySubmit}>
          <Card>
            <CardContent className="pt-6">
                <Textarea 
                  placeholder={user ? "Write your reply here..." : "Please log in to reply."}
                  className="min-h-[120px]"
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  required
                  disabled={!user}
                />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={!user || !newReply.trim()}>Post Reply</Button>
            </CardFooter>
          </Card>
        </form>
      </div>

    </div>
  );
}
