'use client'

import { 
  BarChart3, 
  FolderOpen, 
  Calendar, 
  Bot, 
  Play, 
  Shield, 
  Settings,
  Zap
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/console/dashboard', icon: BarChart3 },
  { name: 'Projects', href: '/console/projects', icon: FolderOpen },
  { name: 'Planner', href: '/console/planner', icon: Calendar },
  { name: 'Agents', href: '/console/agents', icon: Bot },
  { name: 'Execution', href: '/console/execution', icon: Play },
  { name: 'Verification', href: '/console/verification', icon: Shield },
  { name: 'Settings', href: '/console/settings', icon: Settings },
]

export function ConsoleSidebar() {
  const pathname = usePathname()

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-64 bg-card border-r">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b">
        <Link href="/console/dashboard" className="flex items-center gap-2">
          <Zap className="h-6 w-6" />
          <span className="text-lg font-semibold">Spirit AI</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t">
        <div className="text-xs text-muted-foreground">
          <p>Spirit AI Console</p>
          <p>v1.0.0</p>
        </div>
      </div>
    </div>
  )
}