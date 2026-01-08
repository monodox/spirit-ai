'use client'

import { Button } from '@/components/ui/button'
import { 
  Menu, 
  User, 
  Bell, 
  Search,
  LogOut,
  Settings
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export function ConsoleHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Mobile menu button */}
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-4 w-4" />
        </Button>

        {/* Search */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-10 bg-muted/50"
            />
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs"></span>
          </Button>

          {/* User menu */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <User className="h-4 w-4" />
            </Button>
            
            {/* User dropdown items (would be in a dropdown menu) */}
            <div className="hidden">
              <Link href="/console/settings" className="flex items-center gap-2 px-2 py-1 text-sm">
                <Settings className="h-4 w-4" />
                Settings
              </Link>
              <Link href="/auth/login" className="flex items-center gap-2 px-2 py-1 text-sm">
                <LogOut className="h-4 w-4" />
                Sign Out
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}