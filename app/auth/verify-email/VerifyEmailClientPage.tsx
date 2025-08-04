"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"
import { useAuth } from "@/lib/auth-client"

export default function VerifyEmailClientPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { exchangeCodeForSession } = useAuth() // Assuming exchangeCodeForSession can be used client-side to check session
  const [verificationStatus, setVerificationStatus] = useState<"verifying" | "success" | "error">("verifying")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const verifyToken = async () => {
      const token_hash = searchParams.get("token_hash")
      const type = searchParams.get("type")

      if (token_hash && type) {
        try {
          // In a real better-auth/react implementation, you'd use a method
          // like exchangeCodeForSession or a specific verifyEmail function
          // that takes the token_hash and type.
          // For this mock, we'll simulate success after a delay.
          await new Promise((resolve) => setTimeout(resolve, 1500))
          // If exchangeCodeForSession was used, it would update the session.
          // For this mock, we just set status to success.
          setVerificationStatus("success")
          setTimeout(() => router.push("/dashboard"), 3000) // Redirect to dashboard
        } catch (error: any) {
          setVerificationStatus("error")
          setErrorMessage(error.message || "Failed to verify email. Please try again.")
        }
      } else {
        setVerificationStatus("error")
        setErrorMessage("Invalid verification link. Missing token or type.")
      }
    }

    verifyToken()
  }, [searchParams, router, exchangeCodeForSession])

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <AnimatedBackground />
      <GlassCard className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Email Verification</CardTitle>
          <CardDescription>
            {verificationStatus === "verifying" && "Please wait while we verify your email address."}
            {verificationStatus === "success" && "Your email has been successfully verified!"}
            {verificationStatus === "error" && "Email verification failed."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {verificationStatus === "verifying" && (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}
          {verificationStatus === "success" && (
            <>
              <p className="text-green-600">You will be redirected to the dashboard shortly.</p>
              <Button onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
            </>
          )}
          {verificationStatus === "error" && (
            <>
              <p className="text-red-500">{errorMessage}</p>
              <Button onClick={() => router.push("/auth/signin")}>Go to Sign In</Button>
            </>
          )}
        </CardContent>
      </GlassCard>
    </div>
  )
}
