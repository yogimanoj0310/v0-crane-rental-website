"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

export default function SetupAdminPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const adminEmail = "admin@credentials"
  const adminPassword = "credentials"

  const createAdminAccount = async () => {
    setStatus("loading")
    setMessage("Creating admin account...")

    try {
      const response = await fetch("/api/create-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: adminEmail, password: adminPassword }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to create admin account")
      }

      setStatus("success")
      setMessage("Admin account created successfully with confirmed email!")
    } catch (error: any) {
      setStatus("error")
      setMessage(error.message)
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
              <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-white mb-2">Admin Credentials:</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-zinc-400">Email:</span>
                    <p className="text-warning font-mono">{adminEmail}</p>
                  </div>
                  <div>
                    <span className="text-zinc-400">Password:</span>
                    <p className="text-warning font-mono">{adminPassword}</p>
                  </div>
                </div>
              </div>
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

          {status === "success" && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-green-500">
                <CheckCircle2 className="h-6 w-6" />
                <p className="font-semibold">Account Created Successfully!</p>
              </div>

              <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-white mb-3">Your Admin Credentials:</h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-zinc-400 mb-1">Email:</p>
                    <p className="text-warning font-mono text-sm bg-zinc-900 p-2 rounded">{adminEmail}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 mb-1">Password:</p>
                    <p className="text-warning font-mono text-sm bg-zinc-900 p-2 rounded">{adminPassword}</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-zinc-700">
                  <p className="text-xs text-zinc-400">✅ Email is confirmed - you can login immediately!</p>
                </div>
              </div>

              <Button
                onClick={() => (window.location.href = "/auth/admin-login")}
                className="w-full bg-warning hover:bg-warning/90 text-black font-semibold"
              >
                Go to Admin Login
              </Button>
            </div>
          )}

          {status === "error" && (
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
