
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function NewDiscussionPage() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form submission here,
    // like sending the data to a server.
    // For now, we'll just navigate back to the community page.
    router.push('/community');
  };

  return (
    <div className="container mx-auto max-w-2xl space-y-8 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Start a New Discussion</h1>
        <p className="text-muted-foreground mt-2">
          Share your thoughts, theories, or questions with the community.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Create a New Post</CardTitle>
            <CardDescription>
              Choose a relevant category and write your post. Please be respectful of others.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid w-full gap-2">
              <Label htmlFor="title">Discussion Title</Label>
              <Input id="title" placeholder="e.g., 'What if Gojo never got sealed?'" required />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="category">Category</Label>
              <Select name="category" defaultValue="General Discussion">
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="General Discussion">General Discussion</SelectItem>
                  <SelectItem value="Attack on Titan">Attack on Titan</SelectItem>
                  <SelectItem value="Jujutsu Kaisen">Jujutsu Kaisen</SelectItem>
                  <SelectItem value="One Piece">One Piece</SelectItem>
                  <SelectItem value="Cyber-Odyssey">Cyber-Odyssey</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid w-full gap-2">
              <Label htmlFor="content">Your Post</Label>
              <Textarea
                id="content"
                placeholder="Write your detailed thoughts here..."
                className="min-h-[200px]"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit">Post Discussion</Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
