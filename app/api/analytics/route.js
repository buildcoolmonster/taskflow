import { NextResponse } from "next/server"

// In-memory storage for demo purposes
const tasks = []

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") || "default"

    // Filter tasks by user
    const userTasks = tasks.filter((task) => task.userId === userId)

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

    // Calculate analytics
    const todayTasks = userTasks.filter((task) => {
      const taskDate = new Date(task.createdAt)
      return taskDate >= today
    })

    const weekTasks = userTasks.filter((task) => {
      const taskDate = new Date(task.createdAt)
      return taskDate >= thisWeek
    })

    const overdueTasks = userTasks.filter((task) => {
      if (!task.dueDate || task.completed) return false
      return new Date(task.dueDate) < today
    })

    const upcomingTasks = userTasks.filter((task) => {
      if (!task.dueDate || task.completed) return false
      const dueDate = new Date(task.dueDate)
      const threeDaysFromNow = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000)
      return dueDate >= today && dueDate <= threeDaysFromNow
    })

    const highPriorityTasks = userTasks.filter((task) => task.priority === "high" && !task.completed)
    const completedTasks = userTasks.filter((task) => task.completed)

    const analytics = {
      total: userTasks.length,
      completed: completedTasks.length,
      todayCreated: todayTasks.length,
      todayCompleted: todayTasks.filter((task) => task.completed).length,
      weekCompleted: weekTasks.filter((task) => task.completed).length,
      overdue: overdueTasks.length,
      upcoming: upcomingTasks.length,
      highPriority: highPriorityTasks.length,
      completionRate: userTasks.length > 0 ? (completedTasks.length / userTasks.length) * 100 : 0,
      priorityBreakdown: {
        high: userTasks.filter((task) => task.priority === "high").length,
        medium: userTasks.filter((task) => task.priority === "medium").length,
        low: userTasks.filter((task) => task.priority === "low").length,
      },
      tagsUsage: userTasks.reduce((acc, task) => {
        task.tags.forEach((tag) => {
          acc[tag] = (acc[tag] || 0) + 1
        })
        return acc
      }, {}),
    }

    return NextResponse.json({
      success: true,
      data: analytics,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch analytics" }, { status: 500 })
  }
}
