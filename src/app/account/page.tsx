
"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Home, Search, Bookmark, Download, Settings, User, Shield } from "lucide-react";
import Link from "next/link";

export default function AccountPage() {
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = useState("Sophia");
  const [email, setEmail] = useState("sophia@example.com");
  const [password, setPassword] = useState("••••••••");

  const [tempName, setTempName] = useState(name);
  const [tempEmail, setTempEmail] = useState(email);
  const [tempPassword, setTempPassword] = useState(password);

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    const storedEmail = localStorage.getItem("userEmail");
    const storedPassword = localStorage.getItem("userPassword");

    if (storedName) {
      setName(storedName);
      setTempName(storedName);
    }
    if (storedEmail) {
      setEmail(storedEmail);
      setTempEmail(storedEmail);
    }
    if (storedPassword) {
      setPassword(storedPassword);
      setTempPassword(storedPassword);
    }
  }, []);


  const handleProfileUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setName(tempName);
    setEmail(tempEmail);
    setPassword(tempPassword);
    localStorage.setItem("userName", tempName);
    localStorage.setItem("userEmail", tempEmail);
    localStorage.setItem("userPassword", tempPassword);
  };

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-background group/design-root overflow-x-hidden transition-colors duration-300 font-body">
      <div className="flex h-full grow flex-col">
        <div className="flex flex-1">
          <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border p-4 transition-colors duration-300">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <User className="h-6 w-6 text-muted-foreground" />
               </div>
              <div>
                <h1 className="text-foreground text-lg font-semibold">{name}</h1>
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              <a className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md transition-colors duration-200" href="#">
                <Home className="h-5 w-5" />
                <span className="text-sm font-medium">Home</span>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md transition-colors duration-200" href="#">
                <Search className="h-5 w-5" />
                <span className="text-sm font-medium">Search</span>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md transition-colors duration-200" href="#">
                <Bookmark className="h-5 w-5" />
                <span className="text-sm font-medium">My List</span>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-accent rounded-md transition-colors duration-200" href="#">
                <Download className="h-5 w-5" />
                <span className="text-sm font-medium">Downloads</span>
              </a>
              <a className="flex items-center gap-3 px-3 py-2 text-white bg-destructive rounded-md" href="#">
                <Settings className="h-5 w-5" />
                <span className="text-sm font-medium">Settings</span>
              </a>
            </nav>
          </aside>
          <main className="flex-1 p-4 md:p-8">
            <header className="mb-8 flex justify-between items-center">
              <h1 className="text-4xl font-bold text-foreground tracking-tight">Account</h1>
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
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          className="mt-2"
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
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
