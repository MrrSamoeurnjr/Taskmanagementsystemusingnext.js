import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface Project {
  id: number
  name: string
  description: string | null
  color: string
  status: string
  user_id: string
  created_at: string
  updated_at: string
}

export interface Task {
  id: number
  title: string
  description: string | null
  status: "todo" | "in-progress" | "completed"
  priority: "low" | "medium" | "high"
  due_date: string | null
  project_id: number
  user_id: string
  created_at: string
  updated_at: string
}

export interface Comment {
  id: number
  content: string
  task_id: number
  user_id: string
  created_at: string
}

// Project functions
export async function getProjects(userId: string): Promise<Project[]> {
  const projects = await sql`
    SELECT * FROM projects 
    WHERE user_id = ${userId} 
    ORDER BY created_at DESC
  `
  return projects as Project[]
}

export async function createProject(project: Omit<Project, "id" | "created_at" | "updated_at">): Promise<Project> {
  const [newProject] = await sql`
    INSERT INTO projects (name, description, color, status, user_id)
    VALUES (${project.name}, ${project.description}, ${project.color}, ${project.status}, ${project.user_id})
    RETURNING *
  `
  return newProject as Project
}

export async function updateProject(id: number, updates: Partial<Project>): Promise<Project> {
  const [updatedProject] = await sql`
    UPDATE projects 
    SET name = COALESCE(${updates.name}, name),
        description = COALESCE(${updates.description}, description),
        color = COALESCE(${updates.color}, color),
        status = COALESCE(${updates.status}, status),
        updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `
  return updatedProject as Project
}

// Task functions
export async function getTasks(projectId: number): Promise<Task[]> {
  const tasks = await sql`
    SELECT * FROM tasks 
    WHERE project_id = ${projectId} 
    ORDER BY created_at DESC
  `
  return tasks as Task[]
}

export async function getTasksByUser(userId: string): Promise<Task[]> {
  const tasks = await sql`
    SELECT * FROM tasks 
    WHERE user_id = ${userId} 
    ORDER BY created_at DESC
  `
  return tasks as Task[]
}

export async function createTask(task: Omit<Task, "id" | "created_at" | "updated_at">): Promise<Task> {
  const [newTask] = await sql`
    INSERT INTO tasks (title, description, status, priority, due_date, project_id, user_id)
    VALUES (${task.title}, ${task.description}, ${task.status}, ${task.priority}, ${task.due_date}, ${task.project_id}, ${task.user_id})
    RETURNING *
  `
  return newTask as Task
}

export async function updateTask(id: number, updates: Partial<Task>): Promise<Task> {
  const [updatedTask] = await sql`
    UPDATE tasks 
    SET title = COALESCE(${updates.title}, title),
        description = COALESCE(${updates.description}, description),
        status = COALESCE(${updates.status}, status),
        priority = COALESCE(${updates.priority}, priority),
        due_date = COALESCE(${updates.due_date}, due_date),
        updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `
  return updatedTask as Task
}

export async function deleteTask(id: number): Promise<void> {
  await sql`DELETE FROM tasks WHERE id = ${id}`
}

// Analytics functions
export async function getProjectStats(userId: string) {
  const [stats] = await sql`
    SELECT 
      COUNT(DISTINCT p.id) as total_projects,
      COUNT(DISTINCT t.id) as total_tasks,
      COUNT(DISTINCT CASE WHEN t.status = 'completed' THEN t.id END) as completed_tasks,
      COUNT(DISTINCT CASE WHEN t.status = 'in-progress' THEN t.id END) as in_progress_tasks,
      COUNT(DISTINCT CASE WHEN t.status = 'todo' THEN t.id END) as todo_tasks
    FROM projects p
    LEFT JOIN tasks t ON p.id = t.project_id
    WHERE p.user_id = ${userId}
  `
  return stats
}
