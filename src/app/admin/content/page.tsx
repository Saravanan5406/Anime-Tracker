
'use client';

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockShows } from "@/lib/data";
import { MoreHorizontal, PlusCircle, Search } from "lucide-react";
import Image from "next/image";

export default function AdminContentPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const filteredShows = mockShows.filter(show =>
        show.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Content</h1>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Content
                </Button>
            </div>
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardHeader>
                    <CardTitle>Content Management</CardTitle>
                    <div className="relative mt-4">
                        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                        <Input
                            placeholder="Search content..."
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
                                <TableHead>Title</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Year</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredShows.map(show => (
                                <TableRow key={show.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Image src={show.coverImage} alt={show.title} width={40} height={60} className="rounded-md object-cover" />
                                            <span className="font-medium">{show.title}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={show.type === 'Anime' ? 'default' : 'secondary'}>{show.type}</Badge>
                                    </TableCell>
                                    <TableCell>{show.releaseYear}</TableCell>
                                    <TableCell>{show.status}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                                <DropdownMenuItem className="text-red-500">Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
