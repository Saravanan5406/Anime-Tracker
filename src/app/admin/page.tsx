
'use client';

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Cloud, Film, Users } from "lucide-react"
import { getInitials } from "@/lib/utils";

const initialActivities = [
    {
        user: { name: 'User A', avatarFallback: 'A' },
        action: "Updated content 'The Midnight Sun'",
        timestamp: '2024-01-15 10:30 AM',
    },
    {
        user: { name: 'User B', avatarFallback: 'B' },
        action: "Added new user 'User C'",
        timestamp: '2024-01-15 09:45 AM',
    },
    {
        user: { name: 'User D', avatarFallback: 'D' },
        action: 'Modified settings',
        timestamp: '2024-01-15 08:20 AM',
    },
    {
        user: { name: 'User E', avatarFallback: 'E' },
        action: 'Viewed user logs',
        timestamp: '2024-01-15 07:15 AM',
    },
    {
        user: { name: 'User F', avatarFallback: 'F' },
        action: "Uploaded content 'The Crimson Moon'",
        timestamp: '2024-01-15 06:00 AM',
    },
];

export default function AdminDashboardPage() {
    const [activities] = useState(initialActivities);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/50">
              <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="font-medium text-gray-500 dark:text-gray-400">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">1,234</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-green-100 p-3 dark:bg-green-900/50">
              <Film className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="font-medium text-gray-500 dark:text-gray-400">Active Content</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">567</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-red-100 p-3 dark:bg-red-900/50">
              <Cloud className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="font-medium text-gray-500 dark:text-gray-400">System Uptime</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">99.9%</p>
            </div>
          </CardContent>
        </Card>
      </div>
      <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <CardHeader className="p-6">
            <CardTitle className="text-xl text-gray-900 dark:text-white">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader className="bg-gray-50 dark:bg-gray-900/50">
                    <TableRow>
                        <TableHead className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</TableHead>
                        <TableHead className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</TableHead>
                        <TableHead className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Timestamp</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {activities.map((activity, index) => (
                        <TableRow key={index}>
                            <TableCell className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">{getInitials(activity.user.name)}</AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-gray-900 dark:text-white">{activity.user.name}</span>
                            </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">{activity.action}</TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">{activity.timestamp}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
