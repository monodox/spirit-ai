import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Home, Mail, Settings } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="container mx-auto p-8">
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Home className="h-5 w-5" />
              Welcome to Next.js
            </CardTitle>
            <CardDescription>
              A modern React application with Tailwind CSS and shadcn/ui
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full" variant="default">
              <Mail className="mr-2 h-4 w-4" />
              Get Started
            </Button>
            <Button className="w-full" variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}