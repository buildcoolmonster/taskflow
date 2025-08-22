import { NextResponse } from "next/server"

// In-memory storage for demo purposes
// In production, this would connect to a database
const tasks = []

export async function GET(request, { params }) {
  try {
    const { id } = params
    const task = tasks.find((t) => t.id === id)

    if (!task) {
      return NextResponse.json({ success: false, error: "Task not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: task,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch task" }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params
    const body = await request.json()

    const taskIndex = tasks.findIndex((t) => t.id === id)

    if (taskIndex === -1) {
      return NextResponse.json({ success: false, error: "Task not found" }, { status: 404 })
    }

    // Update task with new data
    const updatedTask = {
      ...tasks[taskIndex],
      ...body,
      updatedAt: new Date(),
    }

    tasks[taskIndex] = updatedTask

    return NextResponse.json({
      success: true,
      data: updatedTask,
      message: "Task updated successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update task" }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params
    const taskIndex = tasks.findIndex((t) => t.id === id)

    if (taskIndex === -1) {
      return NextResponse.json({ success: false, error: "Task not found" }, { status: 404 })
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0]

    return NextResponse.json({
      success: true,
      data: deletedTask,
      message: "Task deleted successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete task" }, { status: 500 })
  }
}
