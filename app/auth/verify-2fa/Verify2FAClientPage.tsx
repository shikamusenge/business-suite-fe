"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"
import { FloatingLabelInput } from "@/components/ui/floating-label-input"

export default function Verify2FAClientPage() {
  const { user } = useAuth()
  const [verificationCode, setVerificationCode] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      // Simulate API call to verify 2FA code
      await new Promise((resolve) => setTimeout(resolve, 1000))
      if (verificationCode === "123456") {
        // Mock successful verification
        router.push("/dashboard") // Redirect to dashboard on successful 2FA verification
      } else {
        throw new Error("Invalid verification code.")
      }
    } catch (err: any) {
      setError(err.message || "Failed to verify code.")
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="relative flex min-h-screen items-center justify-center p-4">
        <AnimatedBackground />
        <GlassCard className="w-full max-w-md text-center">
          <CardTitle>Access Denied</CardTitle>
          <CardDescription>Please sign in to verify 2FA.</CardDescription>
          <Button onClick={() => router.push("/auth/signin")} className="mt-4">
            Sign In
          </Button>
        </GlassCard>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <AnimatedBackground />
      <GlassCard className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Verify Two-Factor Authentication</CardTitle>
          <CardDescription>Enter the 6-digit code from your authenticator app.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleVerifyCode} className="space-y-6">
            <FloatingLabelInput
              id="verificationCode"
              label="Verification Code"
              type="text"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              maxLength={6}
              required
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Verifying..." : "Verify Code"}
            </Button>
          </form>
        </CardContent>
      </GlassCard>
    </div>
  )
}
