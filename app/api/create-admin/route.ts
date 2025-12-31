import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    const supabaseAdmin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm email
      user_metadata: { role: "admin" },
    })

    if (error) {
      // If user already exists, just return success
      if (error.message.includes("already registered") || error.message.includes("already exists")) {
        return NextResponse.json({
          success: true,
          message: "Admin account already exists. You can login now.",
        })
      }
      throw error
    }

    return NextResponse.json({
      success: true,
      message: "Admin account created successfully!",
      user: data.user,
    })
  } catch (error: any) {
    console.error("[v0] Error creating admin:", error)
    return NextResponse.json({ error: error.message || "Failed to create admin account" }, { status: 500 })
  }
}
