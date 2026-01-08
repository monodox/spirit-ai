import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  ChevronDown, 
  Circle, 
  Bot, 
  Brain, 
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  Zap
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Top Section: Project Selector + System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Selector */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-2xl font-bold">No Active Project</h1>
                  <Button variant="ghost" size="sm">
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-muted-foreground">Select or create a project to begin autonomous execution</p>
              </div>
              <Button>Create Project</Button>
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Circle className="h-3 w-3 fill-gray-400 text-gray-400" />
              <span className="text-sm font-medium text-muted-foreground">Idle</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">No active project</p>
          </CardContent>
        </Card>
      </div>

      {/* Center Section: Progress + Current Phase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Phase */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Current Phase
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="text-4xl font-bold text-muted-foreground mb-2">—</div>
              <p className="text-muted-foreground">No active phase</p>
              <p className="text-xs text-muted-foreground mt-1">
                Phases: Planning → Executing → Verifying → Replanning
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Overall Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Overall Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="text-4xl font-bold text-muted-foreground mb-2">0%</div>
              <p className="text-muted-foreground">No progress to track</p>
              <div className="w-full bg-muted rounded-full h-2 mt-4">
                <div className="bg-primary h-2 rounded-full" style={{ width: '0%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goal Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Goal Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <p className="text-muted-foreground">No active goal defined</p>
            <p className="text-xs text-muted-foreground mt-1">
              Create a project to set autonomous execution goals
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Section: Agent Status + Last Decision + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Agents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              Active Agents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <div className="text-2xl font-bold text-muted-foreground mb-2">0</div>
              <p className="text-sm text-muted-foreground">agents working</p>
              <p className="text-xs text-muted-foreground">0 idle</p>
            </div>
          </CardContent>
        </Card>

        {/* Last Autonomous Decision */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Last Decision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <AlertCircle className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No decisions made</p>
              <p className="text-xs text-muted-foreground mt-1">
                Autonomous decisions will appear here
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Live Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Live Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <div className="text-muted-foreground">
                <Circle className="h-6 w-6 mx-auto mb-2" />
                <p className="text-sm">No activity</p>
                <p className="text-xs mt-1">System is idle</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}