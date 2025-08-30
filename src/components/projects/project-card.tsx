"use client"

import type { Project } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Calendar, CheckCircle2, Circle } from "lucide-react"

interface ProjectCardProps {
  project: Project
  onClick: () => void
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const completionPercentage = project.taskCount > 0 ? (project.completedTasks / project.taskCount) * 100 : 0
  const isCompleted = project.completedTasks === project.taskCount && project.taskCount > 0

  return (
    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-4 h-4 rounded-full ${project.color}`} />
            <CardTitle className="text-lg font-semibold">{project.name}</CardTitle>
          </div>
          {isCompleted ? (
            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Complete
            </Badge>
          ) : (
            <Badge variant="outline">
              <Circle className="h-3 w-3 mr-1" />
              Active
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">
              {project.completedTasks}/{project.taskCount} tasks
            </span>
          </div>
          <Progress value={completionPercentage} className="h-2" />
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Calendar className="h-3 w-3" />
            <span>Updated {project.updatedAt.toLocaleDateString()}</span>
          </div>
          <span>{Math.round(completionPercentage)}% complete</span>
        </div>
      </CardContent>
    </Card>
  )
}
