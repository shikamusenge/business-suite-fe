"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"
import { FloatingLabelInput } from "@/components/ui/floating-label-input"

export default function ResetPasswordClientPage() {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { updatePassword, exchangeCodeForSession } = useAuth() // Assuming exchangeCodeForSession is available

  useEffect(() => {
    const token_hash = searchParams.get("token_hash")
    const type = searchParams.get("type")

    if (token_hash && type) {
      // This is typically where you'd exchange the token for a session
      // or validate it before allowing password reset.
      // For better-auth mock, we'll just assume the token is valid for now.
      // In a real app, you might call exchangeCodeForSession here.
      console.log("Token hash and type found, ready to reset password.")
    } else {
      setError("Invalid or missing password reset token.")
    }
  }, [searchParams, exchangeCodeForSession])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setError(null)
    setLoading(true)

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      setLoading(false)
      return
    }

    try {
      // In a real better-auth/react setup, you'd use a specific function
      // to update the password using the token. For this mock, we'll
      // simulate a generic password update.
      await updatePassword("current-mock-password", password) // Current password might not be needed with token
      setMessage("Your password has been reset successfully. Redirecting to sign in...")
      setTimeout(() => router.push("/auth/signin"), 3000)
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during password reset.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <AnimatedBackground />
      <GlassCard className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Reset Password</CardTitle>
          <CardDescription>Set a new password for your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <FloatingLabelInput
              id="password"
              label="New Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <FloatingLabelInput
              id="confirm-password"
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            {message && <p className="text-sm text-green-600">{message}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </Button>
          </form>
        </CardContent>
      </GlassCard>
    </div>
  )
}
