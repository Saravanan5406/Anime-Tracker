
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from 'next/navigation';
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Home, Search, Bookmark, Settings, LogOut, Loader, Shield, BarChart, Share2, Clapperboard, Upload, Trash2 } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, updateProfile, updateEmail } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AccountPage() {
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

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
        await auth.currentUser?.reload();
        setUser(auth.currentUser);
        router.refresh();
      }

      if (tempEmail !== email) {
        try {
          await updateEmail(user, tempEmail);
          setEmail(tempEmail);
        } catch (error) {
          console.error("Error updating email. Please re-authenticate.", error);
          alert("To change your email, please sign out and sign back in, as it requires recent authentication.");
        }
      }

      if (tempPassword) {
         try {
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
  
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && user) {
      // In a real app, you would upload the file to a storage service (like Firebase Storage)
      // and get a download URL. For this demo, we'll use a placeholder image.
      const newPhotoURL = `https://picsum.photos/seed/${Date.now()}/200`;

      try {
        await updateProfile(user, { photoURL: newPhotoURL });
        await auth.currentUser?.reload();
        setUser(auth.currentUser); // This will update the state and re-render with the new avatar
        router.refresh(); // Force a refresh to update header component
      } catch (error) {
        console.error("Error updating profile picture:", error);
        alert("Failed to update profile picture. Please try again.");
      }
    }
  };

  const handleRemovePhoto = async () => {
    if (!user) return;

    try {
      await updateProfile(user, { photoURL: "" });
      await auth.currentUser?.reload();
      setUser(auth.currentUser);
      router.refresh();
    } catch (error) {
      console.error("Error removing profile picture:", error);
      alert("Failed to remove profile picture. Please try again.");
    }
  };


  if (loading || !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground tracking-tight font-headline">Account Settings</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleProfileUpdate}>
                <div className="flex items-center space-x-4">
                   <div className="relative group">
                    <Avatar className="h-20 w-20 cursor-pointer">
                      <AvatarImage src={user?.photoURL || undefined} alt={name} />
                      <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div 
                      className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={handleAvatarClick}
                    >
                      <Upload className="h-6 w-6 text-white" />
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange}
                      className="hidden"
                      accept="image/png, image/jpeg"
                    />
                  </div>
                  <div className="w-full">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      className="mt-1"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                     />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    className="mt-1"
                    value={tempEmail}
                     onChange={(e) => setTempEmail(e.target.value)}
                  />
                </div>
                 <div>
                  <Label htmlFor="password">New Password</Label>
                  <Input
                    id="password"
                    type="password"
                    className="mt-1"
                    placeholder="Enter a new password"
                    value={tempPassword}
                    onChange={(e) => setTempPassword(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit">
                    Update Profile
                  </Button>
                   {user?.photoURL && (
                    <Button variant="outline" type="button" onClick={handleRemovePhoto}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Remove Photo
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Preferences</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="flex items-center justify-between">
                <Label htmlFor="theme-toggle" className="text-base">Dark Mode</Label>
                <Switch
                  id="theme-toggle"
                  checked={theme === 'dark'}
                  onCheckedChange={toggleTheme}
                />
               </div>
                 <p className="text-sm text-muted-foreground mt-2">Toggle between light and dark themes.</p>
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
              <CardTitle>Danger Zone</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-6">Log out of your account. This will end your current session.</p>
              <Button variant="destructive" onClick={handleSignOut} className="w-full">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
