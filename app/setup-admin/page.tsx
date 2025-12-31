"use client"

import { useState } from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

export default function SetupAdminPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const [credentials, setCredentials] = useState({ email: "", password: "" })

  const createAdminAccount = async () => {
    setStatus("loading")
    setMessage("Creating admin account...")

    const adminEmail = credentials.email || "admin@cranerentals.com"
    const adminPassword = credentials.password || "Admin@2025"

    try {
      const supabase = createBrowserClient()

      // Create admin user
      const { data, error } = await supabase.auth.signUp({
        email: adminEmail,
        password: adminPassword,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/admin`,
        },
      })

      if (error) {
        if (error.message.includes("already registered")) {
          setStatus("error")
          setMessage("Admin account already exists! Use the credentials below to login.")
          setCredentials({ email: adminEmail, password: adminPassword })
        } else {
          throw error
        }
      } else {
        setStatus("success")
        setMessage("Admin account created successfully!")
        setCredentials({ email: adminEmail, password: adminPassword })
      }
    } catch (error: any) {
      setStatus("error")
      setMessage(`Error: ${error.message}`)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-zinc-900 border-zinc-800">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-white">Admin Account Setup</CardTitle>
          <CardDescription className="text-zinc-400">Create your admin account to access the dashboard</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {status === "idle" && (
            <div className="space-y-4">
              <p className="text-zinc-300 text-sm">
                Click the button below to create an admin account with pre-configured credentials.
              </p>
              <Button
                onClick={createAdminAccount}
                className="w-full bg-warning hover:bg-warning/90 text-black font-semibold"
              >
                Create Admin Account
              </Button>
            </div>
          )}

          {status === "loading" && (
            <div className="flex flex-col items-center space-y-4 py-8">
              <Loader2 className="h-12 w-12 animate-spin text-warning" />
              <p className="text-zinc-300">{message}</p>
            </div>
          )}

          {(status === "success" || (status === "error" && credentials.email)) && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-green-500">
                <CheckCircle2 className="h-6 w-6" />
                <p className="font-semibold">Account Ready!</p>
              </div>

              <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-white mb-3">Your Admin Credentials:</h3>

                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-zinc-400 mb-1">Email:</p>
                    <p className="text-warning font-mono text-sm bg-zinc-900 p-2 rounded">{credentials.email}</p>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-400 mb-1">Password:</p>
                    <p className="text-warning font-mono text-sm bg-zinc-900 p-2 rounded">{credentials.password}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-700">
                  <p className="text-xs text-zinc-400">
                    ⚠️ Save these credentials securely. You can change the password after logging in.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={() => (window.location.href = "/auth/admin-login")}
                  className="w-full bg-warning hover:bg-warning/90 text-black font-semibold"
                >
                  Go to Admin Login
                </Button>
                <Button
                  onClick={() => (window.location.href = "/admin")}
                  variant="outline"
                  className="w-full border-zinc-700 text-white hover:bg-zinc-800"
                >
                  Go to Admin Dashboard
                </Button>
              </div>
            </div>
          )}

          {status === "error" && !credentials.email && (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-red-500">
                <AlertCircle className="h-6 w-6" />
                <p className="font-semibold">Error</p>
              </div>
              <p className="text-zinc-300 text-sm">{message}</p>
              <Button
                onClick={createAdminAccount}
                className="w-full bg-warning hover:bg-warning/90 text-black font-semibold"
              >
                Try Again
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
