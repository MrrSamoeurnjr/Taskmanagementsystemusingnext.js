"use client"

import type React from "react"

import { useState } from "react"
import type { Task } from "@/lib/types"
import { TaskCard } from "./task-card"
import { CreateTaskDialog } from "./create-task-dialog"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Clock } from "lucide-react"

interface TaskBoardProps {
  projectId: string
  tasks: Task[]
  onCreateTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void
}

export function TaskBoard({ projectId, tasks, onCreateTask, onUpdateTask }: TaskBoardProps) {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null)

  const todoTasks = tasks.filter((task) => task.status === "todo")
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress")
  const completedTasks = tasks.filter((task) => task.status === "completed")

  const handleStatusChange = (taskId: string, status: Task["status"]) => {
    onUpdateTask(taskId, { status, updatedAt: new Date() })
  }

  const handlePriorityChange = (taskId: string, priority: Task["priority"]) => {
    onUpdateTask(taskId, { priority, updatedAt: new Date() })
  }

  const handleDragStart = (e: React.DragEvent, task: Task) => {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/html", e.currentTarget.outerHTML)
    e.currentTarget.style.opacity = "0.5"
  }

  const handleDragEnd = (e: React.DragEvent) => {
    e.currentTarget.style.opacity = "1"
    setDraggedTask(null)
    setDragOverColumn(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDragEnter = (e: React.DragEvent, columnStatus: Task["status"]) => {
    e.preventDefault()
    setDragOverColumn(columnStatus)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    // Only clear drag over if we're leaving the column container
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOverColumn(null)
    }
  }

  const handleDrop = (e: React.DragEvent, newStatus: Task["status"]) => {
    e.preventDefault()
    setDragOverColumn(null)

    if (draggedTask && draggedTask.status !== newStatus) {
      handleStatusChange(draggedTask.id, newStatus)
    }
    setDraggedTask(null)
  }

  const columns = [
    {
      title: "To Do",
      status: "todo" as const,
      tasks: todoTasks,
      icon: Circle,
      color: "bg-gray-100 dark:bg-gray-800",
    },
    {
      title: "In Progress",
      status: "in-progress" as const,
      tasks: inProgressTasks,
      icon: Clock,
      color: "bg-blue-100 dark:bg-blue-900",
    },
    {
      title: "Completed",
      status: "completed" as const,
      tasks: completedTasks,
      icon: CheckCircle2,
      color: "bg-green-100 dark:bg-green-900",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Tasks</h3>
          <p className="text-sm text-muted-foreground">Manage and track task progress</p>
        </div>
        <CreateTaskDialog projectId={projectId} onCreateTask={onCreateTask} />
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
          <Circle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No tasks yet</h4>
          <p className="text-muted-foreground mb-4">Create your first task to get started</p>
          <CreateTaskDialog projectId={projectId} onCreateTask={onCreateTask} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((column) => {
            const Icon = column.icon
            const isDropTarget = dragOverColumn === column.status
            return (
              <div key={column.title} className="space-y-4">
                <div className={`p-3 rounded-lg ${column.color}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Icon className="h-4 w-4" />
                      <h4 className="font-medium">{column.title}</h4>
                    </div>
                    <Badge variant="secondary">{column.tasks.length}</Badge>
                  </div>
                </div>
                <div
                  className={`min-h-[200px] space-y-3 p-2 rounded-lg transition-colors ${
                    isDropTarget
                      ? "bg-blue-50 dark:bg-blue-950 border-2 border-dashed border-blue-300 dark:border-blue-700"
                      : "border-2 border-transparent"
                  }`}
                  onDragOver={handleDragOver}
                  onDragEnter={(e) => handleDragEnter(e, column.status)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, column.status)}
                >
                  {column.tasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task)}
                      onDragEnd={handleDragEnd}
                      className="cursor-move"
                    >
                      <TaskCard
                        task={task}
                        onStatusChange={handleStatusChange}
                        onPriorityChange={handlePriorityChange}
                      />
                    </div>
                  ))}
                  {column.tasks.length === 0 && isDropTarget && (
                    <div className="flex items-center justify-center h-24 text-sm text-muted-foreground border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                      Drop task here
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
