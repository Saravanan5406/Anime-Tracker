
'use client';

import { useParams, useRouter } from 'next/navigation';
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
import type { Thread, Reply } from '@/lib/community-data';


function formatRelativeTime(timestamp: number) {
    if (isNaN(timestamp)) {
        return '';
    }
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
}

export default function ThreadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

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
    // In a real app, you would fetch the thread and its replies from Firestore
    // For now, this component will not function correctly until data fetching is implemented
  }, [id]);
  

  const handleLike = () => {
    // In a real app, update likes in Firestore
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReply.trim() || !user) return;
    
    // In a real app, add the reply to Firestore
    setNewReply('');
  }

  const handleDeleteThread = () => {
    if (!thread || !user || user.uid !== thread.author.uid) return;

    // In a real app, delete the thread from Firestore
    router.push('/community');
  };

  const handleDeleteReply = (replyId: string) => {
    // In a real app, delete the reply from Firestore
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
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleDeleteReply(reply.id as string)}>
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
