
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Clapperboard, Cloud, FileText, Film, LayoutDashboard, LogOut, Menu, Search, Settings, Users } from "lucide-react"

export default function AdminDashboardPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-gray-100 text-gray-800 dark:bg-[#1f2937] dark:text-gray-200">
      <div className="flex flex-1">
        <aside className="hidden w-64 flex-col shrink-0 border-r border-gray-700 bg-[#111827] p-6 text-white lg:flex">
          <div className="mb-10 flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-blue-600"></div>
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
          </div>
          <nav className="flex flex-col gap-2">
            <a className="flex items-center gap-3 rounded-md bg-blue-600 px-4 py-2.5 font-semibold text-white" href="#">
              <LayoutDashboard className="h-5 w-5" />
              <span>Dashboard</span>
            </a>
            <a className="flex items-center gap-3 rounded-md px-4 py-2.5 font-medium text-gray-300 hover:bg-gray-700" href="#">
              <Users className="h-5 w-5" />
              <span>Users</span>
            </a>
            <a className="flex items-center gap-3 rounded-md px-4 py-2.5 font-medium text-gray-300 hover:bg-gray-700" href="#">
              <Film className="h-5 w-5" />
              <span>Content</span>
            </a>
            <a className="flex items-center gap-3 rounded-md px-4 py-2.5 font-medium text-gray-300 hover:bg-gray-700" href="#">
              <Settings className="h-5 w-5" />
              <span>Settings</span>
            </a>
            <a className="flex items-center gap-3 rounded-md px-4 py-2.5 font-medium text-gray-300 hover:bg-gray-700" href="#">
              <FileText className="h-5 w-5" />
              <span>Logs</span>
            </a>
          </nav>
          <div className="mt-auto">
            <a className="flex items-center gap-3 rounded-md px-4 py-2.5 font-medium text-gray-300 hover:bg-gray-700" href="#">
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </a>
          </div>
        </aside>
        <main className="flex-1 bg-gray-100 p-6 dark:bg-[#1f2937] lg:p-10">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" className="lg:hidden bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <Menu className="h-6 w-6 text-gray-800 dark:text-white" />
              </Button>
              <div className="relative">
                <Input
                  className="w-full rounded-md border-gray-300 bg-white py-2 pl-10 pr-4 text-gray-900 transition-colors duration-200 focus:border-blue-600 focus:ring-blue-600 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
                  placeholder="Search..."
                  type="search"
                />
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </header>
          <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-white dark:bg-[#111827] border-gray-200 dark:border-gray-700">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/50">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-500 dark:text-gray-400">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">1,234</p>
                </div>
              </CardContent>
            </Card>
             <Card className="bg-white dark:bg-[#111827] border-gray-200 dark:border-gray-700">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/50">
                  <Film className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-500 dark:text-gray-400">Active Content</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">567</p>
                </div>
              </CardContent>
            </Card>
             <Card className="bg-white dark:bg-[#111827] border-gray-200 dark:border-gray-700">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/50">
                  <Cloud className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-500 dark:text-gray-400">System Uptime</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">99.9%</p>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card className="bg-white dark:bg-[#111827] border-gray-200 dark:border-gray-700">
            <CardHeader className="p-6">
                <CardTitle className="text-xl text-gray-900 dark:text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader className="bg-gray-50 dark:bg-gray-800/50">
                        <TableRow>
                            <TableHead className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</TableHead>
                            <TableHead className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</TableHead>
                            <TableHead className="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Timestamp</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody className="divide-y divide-gray-200 dark:divide-gray-700">
                        <TableRow>
                            <TableCell className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">A</AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-gray-900 dark:text-white">User A</span>
                            </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">Updated content 'The Midnight Sun'</TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">2024-01-15 10:30 AM</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                               <Avatar>
                                <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">B</AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-gray-900 dark:text-white">User B</span>
                            </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">Added new user 'User C'</TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">2024-01-15 09:45 AM</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">D</AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-gray-900 dark:text-white">User D</span>
                            </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">Modified settings</TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">2024-01-15 08:20 AM</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">E</AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-gray-900 dark:text-white">User E</span>
                            </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">Viewed user logs</TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">2024-01-15 07:15 AM</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">F</AvatarFallback>
                                </Avatar>
                                <span className="font-medium text-gray-900 dark:text-white">User F</span>
                            </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">Uploaded content 'The Crimson Moon'</TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">2024--15 06:00 AM</TableCell>
                        </TableRow>
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
