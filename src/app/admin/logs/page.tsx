
'use client';

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search } from "lucide-react";

const mockLogs = [
    { level: 'Info', message: 'User logged in: user-eren-abc', timestamp: '2024-07-29 10:00:15' },
    { level: 'Warn', message: 'API response time exceeds 500ms', timestamp: '2024-07-29 10:01:23' },
    { level: 'Error', message: 'Failed to connect to database', timestamp: '2024-07-29 10:02:00' },
    { level: 'Info', message: 'Content updated: show-1', timestamp: '2024-07-29 10:05:45' },
    { level: 'Debug', message: 'Running cron job: update-show-ratings', timestamp: '2024-07-29 10:10:00' },
    { level: 'Info', message: 'User logged out: user-gojo-def', timestamp: '2024-07-29 10:12:30' },
    { level: 'Error', message: 'Unhandled exception in AI service', timestamp: '2024-07-29 10:15:05' },
];

export default function AdminLogsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const filteredLogs = mockLogs.filter(log =>
        log.message.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getBadgeVariant = (level: string) => {
        switch (level.toLowerCase()) {
            case 'error': return 'destructive';
            case 'warn': return 'secondary';
            case 'info': return 'default';
            default: return 'outline';
        }
    };
    
    const getBadgeClass = (level: string) => {
        switch (level.toLowerCase()) {
            case 'error': return 'bg-red-500';
            case 'warn': return 'bg-yellow-500';
            case 'info': return 'bg-blue-500';
            default: return 'bg-gray-500';
        }
    };


    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Logs</h1>
            </div>
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardHeader>
                    <CardTitle>Log Stream</CardTitle>
                    <div className="relative mt-4">
                        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        <Input
                            placeholder="Search logs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-md border-gray-300 bg-white py-2 pl-10 pr-4 text-gray-900 transition-colors duration-200 focus:border-blue-600 focus:ring-blue-600 dark:border-gray-600 dark:bg-gray-800/50 dark:text-gray-200"
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Level</TableHead>
                                <TableHead>Message</TableHead>
                                <TableHead className="w-[200px]">Timestamp</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredLogs.map((log, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        <Badge variant={getBadgeVariant(log.level)} className={getBadgeClass(log.level)}>
                                            {log.level}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="font-mono text-xs">{log.message}</TableCell>
                                    <TableCell className="text-gray-500 dark:text-gray-400">{log.timestamp}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
