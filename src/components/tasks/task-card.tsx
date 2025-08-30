"use client"

import type { Task } from "@/lib/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, Flag, GripVertical } from "lucide-react"

interface TaskCardProps {
  task: Task
  onStatusChange: (taskId: string, status: Task["status"]) => void
  onPriorityChange: (taskId: string, priority: Task["priority"]) => void
}

export function TaskCard({ task, onStatusChange, onPriorityChange }: TaskCardProps) {
  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "high":
        return "text-red-600 dark:text-red-400"
      case "medium":
        return "text-yellow-600 dark:text-yellow-400"
      case "low":
        return "text-green-600 dark:text-green-400"
    }
  }

  const getStatusColor = (status: Task["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "todo":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
    }
  }

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "completed"

  return (
    <Card className="hover:shadow-md transition-shadow select-none">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-2 flex-1">
            <GripVertical className="h-4 w-4 text-muted-foreground mt-0.5 cursor-grab active:cursor-grabbing" />
            <h4 className="font-semibold text-sm leading-tight flex-1">{task.title}</h4>
          </div>
          <div className="flex items-center space-x-1">
            <Flag className={`h-3 w-3 ${getPriorityColor(task.priority)}`} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {task.description && <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>}

        <div className="flex items-center justify-between">
          <Badge variant="secondary" className={getStatusColor(task.status)}>
            {task.status === "in-progress" ? "In Progress" : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </Badge>
        </div>

        {task.dueDate && (
          <div
            className={`flex items-center space-x-1 text-xs ${isOverdue ? "text-red-600 dark:text-red-400" : "text-muted-foreground"}`}
          >
            <Calendar className="h-3 w-3" />
            <span>Due {task.dueDate.toLocaleDateString()}</span>
            {isOverdue && <Clock className="h-3 w-3" />}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <Select value={task.status} onValueChange={(value: Task["status"]) => onStatusChange(task.id, value)}>
            <SelectTrigger className="h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todo">To Do</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={task.priority} onValueChange={(value: Task["priority"]) => onPriorityChange(task.id, value)}>
            <SelectTrigger className="h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
