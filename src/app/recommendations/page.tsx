"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { getRecommendations, State } from './actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { WandSparkles, Bot, ThumbsUp } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const initialState: State = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Thinking...' : 'Get Recommendations'}
      {!pending && <WandSparkles className="ml-2 h-4 w-4" />}
    </Button>
  );
}

export default function RecommendationsPage() {
  const [state, formAction] = useFormState(getRecommendations, initialState);

  return (
    <div className="container mx-auto max-w-2xl space-y-8 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Recommendations</h1>
        <p className="text-muted-foreground mt-2">
          Tell us what you're in the mood for, and our AI will suggest something you'll love!
        </p>
      </div>

      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Find Your Next Favorite Show</CardTitle>
            <CardDescription>
              Based on your recent watchlist, what kind of shows or anime are you looking for?
              Describe genres, themes, or even a specific mood.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid w-full gap-2">
              <Label htmlFor="preferences">Your Preferences</Label>
              <Textarea
                id="preferences"
                name="preferences"
                placeholder="e.g., 'A sci-fi anime with complex characters and a bit of mystery, similar to Ghost in the Shell.'"
                className="min-h-[100px]"
                defaultValue={state.submission?.preferences}
              />
              {state.errors?.preferences && (
                <p className="text-sm font-medium text-destructive">
                  {state.errors.preferences[0]}
                </p>
              )}
            </div>
             <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="count">Number of Recommendations</Label>
                <Select name="count" defaultValue={state.submission?.count?.toString() || "5"}>
                  <SelectTrigger id="count">
                    <SelectValue placeholder="How many shows?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 Shows</SelectItem>
                    <SelectItem value="5">5 Shows</SelectItem>
                    <SelectItem value="10">10 Shows</SelectItem>
                  </SelectContent>
                </Select>
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.message && !state.recommendations && (
        <Alert variant={state.errors ? 'destructive' : 'default'}>
          <AlertTitle>{state.errors ? 'Oops!' : 'Status'}</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      {state.recommendations && state.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="text-primary" />
              Here are your AI-powered recommendations!
            </CardTitle>
             <CardDescription>
              Based on your preferences for "{state.submission?.preferences}"
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {state.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-3 rounded-md border p-4">
                    <ThumbsUp className="h-5 w-5 mt-1 text-green-500 shrink-0" />
                    <span className="font-medium">{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
