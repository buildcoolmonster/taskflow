import { NextResponse } from "next/server"

// In-memory settings storage for demo
const userSettings = {}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") || "default"

    const settings = userSettings[userId] || {
      theme: "system",
      notifications: {
        email: true,
        push: true,
        reminders: true,
      },
      preferences: {
        defaultPriority: "medium",
        autoArchive: false,
        showCompleted: true,
      },
    }

    return NextResponse.json({
      success: true,
      data: settings,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch settings" }, { status: 500 })
  }
}

export async function PUT(request) {
  try {
    const body = await request.json()
    const { userId = "default", ...settings } = body

    // Update user settings
    userSettings[userId] = {
      ...userSettings[userId],
      ...settings,
      updatedAt: new Date(),
    }

    return NextResponse.json({
      success: true,
      data: userSettings[userId],
      message: "Settings updated successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update settings" }, { status: 500 })
  }
}
