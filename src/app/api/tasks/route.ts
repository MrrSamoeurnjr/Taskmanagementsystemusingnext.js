import { type NextRequest, NextResponse } from "next/server"
import { getTasks, createTask, updateTask } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get("projectId")

    if (!projectId) {
      return NextResponse.json({ error: "Project ID required" }, { status: 400 })
    }

    const tasks = await getTasks(Number.parseInt(projectId))
    return NextResponse.json(tasks)
  } catch (error) {
    console.error("Error fetching tasks:", error)
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, status, priority, dueDate, projectId, userId } = body

    if (!title || !projectId || !userId) {
      return NextResponse.json({ error: "Title, projectId, and userId required" }, { status: 400 })
    }

    const task = await createTask({
      title,
      description: description || null,
      status: status || "todo",
      priority: priority || "medium",
      due_date: dueDate || null,
      project_id: Number.parseInt(projectId),
      user_id: userId,
    })

    return NextResponse.json(task)
  } catch (error) {
    console.error("Error creating task:", error)
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json({ error: "Task ID required" }, { status: 400 })
    }

    const task = await updateTask(Number.parseInt(id), updates)
    return NextResponse.json(task)
  } catch (error) {
    console.error("Error updating task:", error)
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 })
  }
}
