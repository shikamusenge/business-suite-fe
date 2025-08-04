"use client"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-client"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"

export default function RoleSelector() {
  const { user, updateUserRole, isLoading: authLoading } = useAuth()
  const [selectedRole, setSelectedRole] = useState(user?.role || "")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const roles = [
    { value: "super-admin", label: "Super Admin" },
    { value: "admin", label: "Admin" },
    { value: "procurement", label: "Procurement" },
    { value: "storekeeper", label: "Storekeeper" },
    { value: "supervisor", label: "Supervisor" },
    { value: "accountant", label: "Accountant" },
    { value: "servant", label: "Servant" },
    { value: "md", label: "MD" },
    { value: "support", label: "Support" },
  ]

  const handleRoleChange = async () => {
    if (!selectedRole) {
      setError("Please select a role.")
      return
    }
    setLoading(true)
    setError(null)
    try {
      await updateUserRole(selectedRole)
      router.push("/dashboard") // Redirect to dashboard after role update
    } catch (err: any) {
      setError(err.message || "Failed to update role.")
    } finally {
      setLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading user data...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    router.push("/auth/signin")
    return null
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <AnimatedBackground />
      <GlassCard className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Select Your Role</CardTitle>
          <CardDescription>Choose the role that best describes your position.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="role-select">Your Role</Label>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger id="role-select">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.value} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button onClick={handleRoleChange} className="w-full" disabled={loading}>
            {loading ? "Saving..." : "Continue to Dashboard"}
          </Button>
        </CardContent>
      </GlassCard>
    </div>
  )
}
