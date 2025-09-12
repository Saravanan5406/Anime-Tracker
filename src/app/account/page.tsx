
"use client";

import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Home, Search, Bookmark, Settings, LogOut, Loader, Shield } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, updateProfile, updateEmail, reauthenticateWithCredential, EmailAuthProvider } from "firebase/auth";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AccountPage() {
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [tempName, setTempName] = useState("");
  const [tempEmail, setTempEmail] = useState("");
  const [tempPassword, setTempPassword] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const displayName = currentUser.displayName || "User";
        const userEmail = currentUser.email || "";

        setName(displayName);
        setTempName(displayName);
        setEmail(userEmail);
        setTempEmail(userEmail);

      } else {
        router.push('/login');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleProfileUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    try {
      if (tempName !== name) {
        await updateProfile(user, { displayName: tempName });
        setName(tempName);
        // Force a reload of the user to update other components
        await auth.currentUser?.reload();
        setUser(auth.currentUser);
        // A full page refresh could also work here to update the sidebar
        router.refresh();
      }

      if (tempEmail !== email) {
        // Updating email in Firebase requires re-authentication.
        try {
          // This is a simplified example. For a real app, you'd prompt for the user's current password.
          await updateEmail(user, tempEmail);
          setEmail(tempEmail);
        } catch (error) {
          console.error("Error updating email. Please re-authenticate.", error);
          alert("To change your email, please sign out and sign back in, as it requires recent authentication.");
        }
      }

      if (tempPassword) {
         try {
           // Updating password also requires re-authentication.
           alert("Password updates are not fully supported in this demo. This requires re-authentication.");
         } catch(error) {
            console.error("Error updating password.", error);
            alert("To change your password, please sign out and sign back in, as it requires recent authentication.");
         }
      }

    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-background group/design-root overflow-x-hidden transition-colors duration-300 font-body">
      <div className="flex h-full grow flex-col">
        <div className="flex flex-1">
          <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border p-4 transition-colors duration-300">
            <div className="flex items-center gap-3 mb-8">
               <Avatar>
                  <AvatarImage src={user?.photoURL || undefined} alt={name} />
                  <AvatarFallback>{name.charAt(0)}</AvatarFallback>
               </Avatar>
              <div>
                <h1 className="text-foreground text-lg font-semibold">{name}</h1>
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              <Link className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md transition-colors duration-200" href="/home">
                <Home className="h-5 w-5" />
                <span className="text-sm font-medium">Home</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md transition-colors duration-200" href="#">
                <Search className="h-5 w-5" />
                <span className="text-sm font-medium">Search</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md transition-colors duration-200" href="/watchlist">
                <Bookmark className="h-5 w-5" />
                <span className="text-sm font-medium">My List</span>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2 text-white bg-destructive rounded-md" href="/account">
                <Settings className="h-5 w-5" />
                <span className="text-sm font-medium">Settings</span>
              </Link>
            </nav>
            <div className="mt-auto">
              <Button variant="ghost" onClick={handleSignOut} className="w-full justify-start">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </aside>
          <main className="flex-1 p-4 md:p-8">
            <header className="mb-8 flex justify-between items-center">
              <h1 className="text-4xl font-bold text-foreground tracking-tight">Account Settings</h1>
              <div className="flex items-center gap-2">
                <Switch
                  id="theme-toggle"
                  checked={theme === 'dark'}
                  onCheckedChange={toggleTheme}
                />
                <Label htmlFor="theme-toggle">Dark Mode</Label>
              </div>
            </header>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-6" onSubmit={handleProfileUpdate}>
                      <div>
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          type="text"
                          className="mt-2"
                          value={tempName}
                          onChange={(e) => setTempName(e.target.value)}
                         />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          className="mt-2"
                          value={tempEmail}
                           onChange={(e) => setTempEmail(e.target.value)}
                        />
                      </div>
                       <div>
                        <Label htmlFor="password">New Password</Label>
                        <Input
                          id="password"
                          type="password"
                          className="mt-2"
                          placeholder="Enter a new password"
                          value={tempPassword}
                          onChange={(e) => setTempPassword(e.target.value)}
                        />
                      </div>
                      <div>
                        <Button type="submit" variant="destructive">
                          Update Profile
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader>
                    <CardTitle>Preferences</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <p className="text-sm text-muted-foreground">This section is managed by the theme toggle in the header.</p>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-8">
                 <Card>
                  <CardHeader>
                    <CardTitle>Admin</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-6">Access the admin dashboard to manage users and content.</p>
                    <Button asChild variant="outline" className="w-full">
                      <Link href="/admin">
                        <Shield className="mr-2 h-4 w-4" />
                        Go to Admin Panel
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-6">
                      View detailed statistics about your watching habits, including total hours watched, favorite genres, and more.
                    </p>
                    <Button variant="secondary" className="w-full">
                      View Analytics
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Watchlist Sharing</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-6">Manage who can view your watchlist and adjust privacy settings.</p>
                    <Button variant="secondary" className="w-full">
                      Manage Sharing
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
    
    