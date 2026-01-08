import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Plus, 
  FolderOpen, 
  Circle, 
  Play, 
  Pause, 
  Archive, 
  Calendar,
  Clock,
  MoreHorizontal,
  Search
} from 'lucide-react'

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground">Manage multiple autonomous projects</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search projects..." className="pl-10" />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">All</Button>
          <Button variant="outline" size="sm">Active</Button>
          <Button variant="outline" size="sm">Paused</Button>
          <Button variant="outline" size="sm">Completed</Button>
        </div>
      </div>

      {/* Projects Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5" />
            Project Registry
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 pb-4 border-b text-sm font-medium text-muted-foreground">
            <div className="col-span-3">Name</div>
            <div className="col-span-4">Goal</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-2">Created</div>
            <div className="col-span-1">Updated</div>
            <div className="col-span-1">Actions</div>
          </div>

          {/* Empty State */}
          <div className="text-center py-12">
            <FolderOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No projects created</h3>
            <p className="text-muted-foreground mb-6">
              Create your first autonomous project to get started with AI-driven execution
            </p>
            
            {/* Create Project Form */}
            <Card className="max-w-md mx-auto text-left">
              <CardHeader>
                <CardTitle className="text-base">Create New Project</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="projectName">Project Name</Label>
                  <Input 
                    id="projectName" 
                    placeholder="e.g., Website Redesign"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="projectGoal">High-Level Goal</Label>
                  <Input 
                    id="projectGoal" 
                    placeholder="e.g., Redesign company website to improve conversion"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="timeConstraint">Time Constraint</Label>
                    <Input 
                      id="timeConstraint" 
                      placeholder="e.g., 2 weeks"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="scopeConstraint">Scope Constraint</Label>
                    <Input 
                      id="scopeConstraint" 
                      placeholder="e.g., Landing page only"
                    />
                  </div>
                </div>
                
                <Button className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Autonomous Project
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Project Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Circle className="h-4 w-4 fill-green-500 text-green-500" />
              <span className="text-sm font-medium">Active Projects</span>
            </div>
            <div className="text-2xl font-bold mt-2">0</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Circle className="h-4 w-4 fill-yellow-500 text-yellow-500" />
              <span className="text-sm font-medium">Paused Projects</span>
            </div>
            <div className="text-2xl font-bold mt-2">0</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Circle className="h-4 w-4 fill-blue-500 text-blue-500" />
              <span className="text-sm font-medium">Completed Projects</span>
            </div>
            <div className="text-2xl font-bold mt-2">0</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FolderOpen className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Total Projects</span>
            </div>
            <div className="text-2xl font-bold mt-2">0</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}