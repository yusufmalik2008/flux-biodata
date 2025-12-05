import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, message, subject } = body

    if (!email || !name || !message) {
      return NextResponse.json({ error: "Missing required fields: email, name, message" }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // 1. Save to a database
    // 2. Send an email notification
    // 3. Integrate with a third-party service
    // For now, we'll just log and return success
    console.log("Contact form submission:", { email, name, message, subject })

    return NextResponse.json(
      {
        success: true,
        message: "Contact form submitted successfully",
        data: { email, name },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Failed to process contact form" }, { status: 500 })
  }
}

export async function OPTIONS(request: NextRequest) {
  return NextResponse.json(
    {},
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    },
  )
}
