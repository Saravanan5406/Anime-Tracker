
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, AlertCircle, Chrome, Info } from 'lucide-react';
import { createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        setIsSubmitted(true);
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          setError('An account with this email already exists.');
        } else {
          setError('Failed to create an account. Please try again.');
        }
        console.error("Signup error:", error);
      });
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push('/home'); // Redirect to home on successful Google sign-up/in
    } catch (error: any) {
       if (error.code === 'auth/unauthorized-domain') {
          setError('Google Sign-In is not enabled for this demo environment. Please use email and password.');
      } else {
        setError('Failed to sign in with Google. Please try again.');
      }
      console.error("Google Sign-In Error:", error.code, error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Sign Up</CardTitle>
          <CardDescription>
            Enter your information to create an account or sign up with Google.
          </CardDescription>
        </CardHeader>
        {isSubmitted ? (
          <CardContent>
            <Alert variant="default" className="border-green-500 bg-green-50 dark:bg-green-900/20">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <AlertTitle className="text-green-700 dark:text-green-400">Account Created Successfully!</AlertTitle>
              <AlertDescription className="text-green-600 dark:text-green-500">
                You can now sign in with your new account.
              </AlertDescription>
            </Alert>
          </CardContent>
        ) : (
          <CardContent className="grid gap-4">
             <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Demo Environment</AlertTitle>
              <AlertDescription>
                Google Sign-In is for demonstration purposes only and is not enabled in this environment. Please use email and password.
              </AlertDescription>
          </Alert>
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Signup Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
             <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
              <Chrome className="mr-2 h-4 w-4" />
              Sign up with Google
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="m@example.com" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input 
                  id="confirm-password" 
                  type="password" 
                  required 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <Button className="w-full" type="submit">Create account</Button>
            </form>
          </CardContent>
        )}
        <CardFooter className="flex flex-col">
          <div className="mt-4 text-center text-sm">
            {isSubmitted ? (
              <Link href="/login" className="underline">
                Proceed to Sign In
              </Link>
            ) : (
              <>
                Already have an account?{' '}
                <Link href="/login" className="underline">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
    
