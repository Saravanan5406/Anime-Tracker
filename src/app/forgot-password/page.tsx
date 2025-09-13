
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { auth, sendPasswordResetEmail } from '@/lib/firebase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitted(false);

    try {
      // In a real application, this would send an email.
      // In this demo environment, email sending is disabled.
      // We'll simulate the success state.
      await sendPasswordResetEmail(auth, email).catch(err => {
        // Suppress errors in the demo for user-not-found, but allow the UI to proceed.
        // In a real app, you might not want to reveal if an email is registered.
        if (err.code !== 'auth/user-not-found') {
          throw err;
        }
      });
      setIsSubmitted(true);
    } catch (error: any) {
      setError('An unexpected error occurred. Please try again.');
      console.error("Password reset error:", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Forgot Password</CardTitle>
          <CardDescription>
            Enter your email and we'll send you a link to reset your password.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="grid gap-4">
             <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Demo Environment</AlertTitle>
              <AlertDescription>
                Password reset emails are not sent in this demo. You can simulate the flow, but you won't receive an email.
              </AlertDescription>
            </Alert>
            {isSubmitted && (
              <Alert variant="default" className="border-green-500 bg-green-50 dark:bg-green-900/20">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <AlertTitle className="text-green-700 dark:text-green-400">Email Sent!</AlertTitle>
                <AlertDescription className="text-green-600 dark:text-green-500">
                  Please check your inbox for a password reset link.
                </AlertDescription>
              </Alert>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitted}
              />
            </div>
            <Button className="w-full" type="submit" disabled={isSubmitted}>
              Send Reset Link
            </Button>
          </CardContent>
        </form>
        <CardFooter className="flex flex-col">
          <div className="mt-4 text-center text-sm">
            <Link href="/login" className="underline">
              Back to Login
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
