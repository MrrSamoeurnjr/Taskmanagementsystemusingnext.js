export interface Project {
  id: string
  name: string
  description: string
  color: string
  createdAt: Date
  updatedAt: Date
  ownerId: string
  taskCount: number
  completedTasks: number
}

export interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "completed"
  priority: "low" | "medium" | "high"
  projectId: string
  assignedTo?: string
  createdAt: Date
  updatedAt: Date
  dueDate?: Date
}
