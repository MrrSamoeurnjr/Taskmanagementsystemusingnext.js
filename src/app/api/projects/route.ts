import { type NextRequest, NextResponse } from "next/server"
import { getProjects, createProject } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const projects = await getProjects(userId)
    return NextResponse.json(projects)
  } catch (error) {
    console.error("Error fetching projects:", error)
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, color, userId } = body

    if (!name || !userId) {
      return NextResponse.json({ error: "Name and userId required" }, { status: 400 })
    }

    const project = await createProject({
      name,
      description: description || null,
      color: color || "#3b82f6",
      status: "active",
      user_id: userId,
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error("Error creating project:", error)
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 })
  }
}
