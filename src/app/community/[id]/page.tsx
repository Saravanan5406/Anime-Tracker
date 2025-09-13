
'use client';

import { notFound, useParams } from 'next/navigation';
import { mockThreads, type Reply } from '@/lib/community-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MessageSquare, ThumbsUp } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function ThreadDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? parseInt(params.id[0], 10) : parseInt(params.id, 10);
  
  const thread = mockThreads.find((t) => t.id === id);
  const [replies, setReplies] = useState<Reply[]>(thread?.replies || []);
  const [newReply, setNewReply] = useState('');

  if (!thread) {
    notFound();
  }
  
  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReply.trim()) return;

    const newReplyObject: Reply = {
      id: replies.length + 100, // mock id
      author: { name: 'CurrentUser', avatar: 'https://i.pravatar.cc/150?u=currentUser' },
      content: newReply,
      timestamp: 'Just now',
    };

    setReplies(prevReplies => [...prevReplies, newReplyObject]);
    setNewReply('');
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
            <AvatarFallback>{thread.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <CardTitle className="text-2xl font-bold font-headline">{thread.title}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <span>Started by <span className="font-medium text-foreground">{thread.author.name}</span> in <span className="font-medium text-foreground">{thread.category}</span></span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90 leading-relaxed whitespace-pre-wrap">{thread.content}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-6 pt-4 border-t">
            <Button variant="ghost" size="sm">
              <ThumbsUp className="mr-2 h-4 w-4" />
              {thread.likes} Likes
            </Button>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span>{replies.length} Replies</span>
            </div>
             <span className="ml-auto">{thread.lastActivity}</span>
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
                <AvatarFallback>{reply.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-grow">
                 <div className="flex items-baseline justify-between">
                    <p className="font-semibold text-foreground">{reply.author.name}</p>
                    <p className="text-xs text-muted-foreground">{reply.timestamp}</p>
                 </div>
                 <p className="text-sm text-foreground/90 mt-1">{reply.content}</p>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Separator />

      <div>
        <h2 className="text-xl font-bold mb-4">Post a Reply</h2>
        <form onSubmit={handleReplySubmit}>
          <Card>
            <CardContent className="pt-6">
                <Textarea 
                  placeholder="Write your reply here..." 
                  className="min-h-[120px]"
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  required
                />
            </CardContent>
            <CardFooter>
              <Button type="submit">Post Reply</Button>
            </CardFooter>
          </Card>
        </form>
      </div>

    </div>
  );
}
