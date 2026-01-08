import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Building2, Plus, Users } from 'lucide-react'

export default function OrganizationPage() {
  return (
    <main className="container mx-auto flex items-center justify-center min-h-screen p-8">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Organization Setup
          </CardTitle>
          <CardDescription>
            Create a new organization or join an existing one
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="create" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="create">Create Organization</TabsTrigger>
              <TabsTrigger value="join">Join Organization</TabsTrigger>
            </TabsList>
            
            <TabsContent value="create" className="space-y-4">
              <div className="text-center mb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                  <Plus className="h-8 w-8 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Create a new organization and invite team members
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="orgName">Organization Name</Label>
                  <Input
                    id="orgName"
                    type="text"
                    placeholder="Enter organization name"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="orgSlug">Organization URL</Label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                      app.com/
                    </span>
                    <Input
                      id="orgSlug"
                      type="text"
                      placeholder="organization-name"
                      className="rounded-l-none"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="orgDescription">Description (Optional)</Label>
                  <Input
                    id="orgDescription"
                    type="text"
                    placeholder="Brief description of your organization"
                  />
                </div>
                
                <Button className="w-full" type="submit">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Organization
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="join" className="space-y-4">
              <div className="text-center mb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Join an existing organization with an invitation code
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="inviteCode">Invitation Code</Label>
                  <Input
                    id="inviteCode"
                    type="text"
                    placeholder="Enter invitation code"
                    className="text-center text-lg tracking-widest"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="orgUrl">Organization URL (Alternative)</Label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                      app.com/
                    </span>
                    <Input
                      id="orgUrl"
                      type="text"
                      placeholder="organization-name"
                      className="rounded-l-none"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    If you know the organization URL, you can request to join
                  </p>
                </div>
                
                <Button className="w-full" type="submit">
                  <Users className="mr-2 h-4 w-4" />
                  Join Organization
                </Button>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 text-center text-sm">
            Need to skip this step?{' '}
            <Button variant="link" className="p-0 h-auto">
              Continue without organization
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}