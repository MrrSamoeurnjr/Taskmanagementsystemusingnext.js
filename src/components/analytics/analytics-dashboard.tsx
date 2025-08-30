"use client"
import type { Project, Task } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProjectProgressChart } from "./project-progress-chart"
import { TaskDistributionChart } from "./task-distribution-chart"
import { ProductivityChart } from "./productivity-chart"
import { BarChart3, CheckCircle2, Clock, TrendingUp } from "lucide-react"

interface AnalyticsDashboardProps {
  projects: Project[]
  tasks: Task[]
}

export function AnalyticsDashboard({ projects, tasks }: AnalyticsDashboardProps) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.status === "completed").length
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress").length
  const overdueTasks = tasks.filter(
    (task) => task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "completed",
  ).length

  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0
  const activeProjects = projects.filter((p) => p.completedTasks < p.taskCount || p.taskCount === 0).length
  const completedProjects = projects.filter((p) => p.completedTasks === p.taskCount && p.taskCount > 0).length

  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      description: `${activeProjects} active, ${completedProjects} completed`,
      icon: BarChart3,
      color: "text-blue-600",
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      description: `${completedTasks} completed, ${inProgressTasks} in progress`,
      icon: CheckCircle2,
      color: "text-green-600",
    },
    {
      title: "Completion Rate",
      value: `${Math.round(completionRate)}%`,
      description: "Overall task completion",
      icon: TrendingUp,
      color: "text-purple-600",
    },
    {
      title: "Overdue Tasks",
      value: overdueTasks,
      description: overdueTasks > 0 ? "Need attention" : "All on track",
      icon: Clock,
      color: overdueTasks > 0 ? "text-red-600" : "text-green-600",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
        <p className="text-muted-foreground">Track your productivity and project progress</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList>
          <TabsTrigger value="projects">Project Progress</TabsTrigger>
          <TabsTrigger value="tasks">Task Distribution</TabsTrigger>
          <TabsTrigger value="productivity">Productivity</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ProjectProgressChart projects={projects} />
            <Card>
              <CardHeader>
                <CardTitle>Project Status Overview</CardTitle>
                <CardDescription>Current status of all projects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {projects.map((project) => {
                  const progress = project.taskCount > 0 ? (project.completedTasks / project.taskCount) * 100 : 0
                  return (
                    <div key={project.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${project.color}`} />
                          <span className="text-sm font-medium">{project.name}</span>
                        </div>
                        <Badge variant={progress === 100 ? "default" : "secondary"}>{Math.round(progress)}%</Badge>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TaskDistributionChart tasks={tasks} />
            <Card>
              <CardHeader>
                <CardTitle>Task Priority Breakdown</CardTitle>
                <CardDescription>Distribution of tasks by priority level</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {["high", "medium", "low"].map((priority) => {
                  const priorityTasks = tasks.filter((task) => task.priority === priority)
                  const percentage = totalTasks > 0 ? (priorityTasks.length / totalTasks) * 100 : 0
                  const color =
                    priority === "high" ? "bg-red-500" : priority === "medium" ? "bg-yellow-500" : "bg-green-500"

                  return (
                    <div key={priority} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${color}`} />
                          <span className="text-sm font-medium capitalize">{priority} Priority</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {priorityTasks.length} tasks ({Math.round(percentage)}%)
                        </span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="productivity" className="space-y-4">
          <ProductivityChart tasks={tasks} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
