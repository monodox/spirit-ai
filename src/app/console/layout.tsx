import { ConsoleSidebar, ConsoleHeader } from '@/components/console'

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <ConsoleSidebar />

      {/* Main content */}
      <div className="pl-64">
        {/* Header */}
        <ConsoleHeader />

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}