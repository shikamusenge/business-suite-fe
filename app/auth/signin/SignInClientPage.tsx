"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"
import { FloatingLabelInput } from "@/components/ui/floating-label-input"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function SignInClientPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
   const [successMessage, setSuccessMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const result = await signIn.email({ email, password })
      if (result?.error) {
        setError(result?.error.message || "Something went wrong try again later")
      } else {
        // Check if user has 2FA enabled (mock check)
        const user2FAEnabled = Math.random() > 0.5 // Simulate 50% chance of 2FA being enabled

        if (user2FAEnabled) {
          // Redirect to 2FA verification
          window.location.href = "/auth/verify-2fa"
        } else {
          setSuccessMessage("Signed in successfully!")
          setEmail("")
          setPassword("")
          localStorage.setItem("token",result.data.token);
          window.location.href = "/dashboard"
        }
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during sign-in.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <AnimatedBackground />
      <GlassCard className="w-full max-w-md">
        <CardHeader className="text-center">
             {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
             {successMessage && (
                  <Alert variant="default" className="bg-success/10 text-success border-success/20">
                    <AlertDescription>{successMessage}</AlertDescription>
                  </Alert>
                )}
          <CardTitle className="text-3xl font-bold">Sign In</CardTitle>
          <CardDescription>Enter your credentials to access your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
  <div className="flex flex-col">
    <label htmlFor="email" className="mb-1 text-sm font-medium text-gray-700">
      Email
    </label>
    <input
      id="email"
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Enter email"
      required
      className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </div>

  <div className="flex flex-col">
    <label htmlFor="password" className="mb-1 text-sm font-medium text-gray-700">
      Password
    </label>
    <input
      id="password"
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Enter password"
      required
      className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </div>
</div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </Button>
            <div className="text-center text-sm">
              Don't have an account?{" "}
              <Link href="/auth/signup" className="text-blue-600 hover:underline">
                Sign Up
              </Link>
            </div>
            <div className="text-center text-sm">
              <Link href="/auth/forgot-password" className="text-blue-600 hover:underline">
                Forgot Password?
              </Link>
            </div>
          </form>
        </CardContent>
      </GlassCard>
    </div>
  )
}
