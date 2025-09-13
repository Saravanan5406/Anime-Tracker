
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function AdminSettingsPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        <CardHeader>
                            <CardTitle>General Settings</CardTitle>
                            <CardDescription>Manage general site settings and preferences.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <Label htmlFor="siteName">Site Name</Label>
                                <Input id="siteName" defaultValue="TrackVerse" />
                            </div>
                            <div>
                                <Label htmlFor="supportEmail">Support Email</Label>
                                <Input id="supportEmail" type="email" defaultValue="support@trackverse.com" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button>Save Changes</Button>
                        </CardFooter>
                    </Card>
                    <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        <CardHeader>
                            <CardTitle>Feature Flags</CardTitle>
                            <CardDescription>Enable or disable features across the site.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="enable-recommendations">AI Recommendations</Label>
                                <Switch id="enable-recommendations" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="enable-community">Community Hub</Label>
                                <Switch id="enable-community" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="enable-new-users">New User Registrations</Label>
                                <Switch id="enable-new-users" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-8">
                    <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                        <CardHeader>
                            <CardTitle>API Keys</CardTitle>
                            <CardDescription>Manage API keys for third-party integrations.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>TMDB API Key</Label>
                                <Input type="password" defaultValue="****************" />
                            </div>
                            <div>
                                <Label>Firebase API Key</Label>
                                <Input type="password" defaultValue="****************" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline">Update Keys</Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    );
}
