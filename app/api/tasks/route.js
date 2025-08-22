import { NextResponse } from "next/server"

// In-memory storage for demo purposes
// In production, this would connect to a database
const tasks = []

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") || "default"

    // Filter tasks by user (in production, this would be handled by database queries)
    const userTasks = tasks.filter((task) => task.userId === userId)

    return NextResponse.json({
      success: true,
      data: userTasks,
      count: userTasks.length,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch tasks" }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { title, description, priority, dueDate, tags, recurring, userId = "default" } = body

    // Validate required fields
    if (!title) {
      return NextResponse.json({ success: false, error: "Title is required" }, { status: 400 })
    }

    const newTask = {
      id: crypto.randomUUID(),
      title,
      description: description || "",
      priority: priority || "medium",
      completed: false,
      dueDate: dueDate ? new Date(dueDate) : null,
      tags: tags || [],
      recurring: recurring || null,
      userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    tasks.push(newTask)

    return NextResponse.json(
      {
        success: true,
        data: newTask,
        message: "Task created successfully",
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create task" }, { status: 500 })
  }
}
