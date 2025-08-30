"use client"

import { useState } from "react"
import type { Project, Task } from "@/lib/types"
import { mockTasks } from "@/lib/mock-data"
import { TaskBoard } from "@/components/tasks/task-board"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Calendar, Users } from "lucide-react"

interface ProjectDetailProps {
  project: Project
  onBack: () => void
  onUpdateProject: (projectId: string, updates: Partial<Project>) => void
}

export function ProjectDetail({ project, onBack, onUpdateProject }: ProjectDetailProps) {
  const [tasks, setTasks] = useState<Task[]>(mockTasks.filter((task) => task.projectId === project.id))

  const handleCreateTask = (taskData: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
    const newTask: Task = {
      ...taskData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setTasks((prev) => [...prev, newTask])

    // Update project task counts
    const updatedTaskCount = tasks.length + 1
    const completedTasks = tasks.filter((t) => t.status === "completed").length
    onUpdateProject(project.id, {
      taskCount: updatedTaskCount,
      completedTasks,
      updatedAt: new Date(),
    })
  }

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, ...updates } : task)))

    // Update project completion stats
    const updatedTasks = tasks.map((task) => (task.id === taskId ? { ...task, ...updates } : task))
    const completedTasks = updatedTasks.filter((t) => t.status === "completed").length
    onUpdateProject(project.id, {
      completedTasks,
      updatedAt: new Date(),
    })
  }

  const completionPercentage =
    tasks.length > 0 ? (tasks.filter((t) => t.status === "completed").length / tasks.length) * 100 : 0

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" onClick={onBack} className="flex items-center space-x-2 bg-transparent">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-6 h-6 rounded-full ${project.color}`} />
            <div>
              <h1 className="text-2xl font-bold">{project.name}</h1>
              <p className="text-muted-foreground">{project.description}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Created {project.createdAt.toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>1 member</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">
                {tasks.filter((t) => t.status === "completed").length}/{tasks.length} tasks
              </span>
            </div>
            <Progress value={completionPercentage} className="h-2" />
            <p className="text-xs text-muted-foreground">{Math.round(completionPercentage)}% complete</p>
          </div>

          <div className="space-y-2">
            <div className="text-sm">
              <span className="text-muted-foreground">Status: </span>
              <span className="font-medium">{completionPercentage === 100 ? "Completed" : "Active"}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Last updated: </span>
              <span className="font-medium">{project.updatedAt.toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      <TaskBoard projectId={project.id} tasks={tasks} onCreateTask={handleCreateTask} onUpdateTask={handleUpdateTask} />
    </div>
  )
}
