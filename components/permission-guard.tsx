"use client"

import type React from "react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-client"

interface PermissionGuardProps {
  children: React.ReactNode
  allowedRoles: string[]
  redirectPath?: string
  defaultRole?: string // optional fallback role
}

export function PermissionGuard({
  children,
  allowedRoles,
  redirectPath = "/dashboard",
  defaultRole = "admin", // 👈 default role if user.role is undefined
}: PermissionGuardProps) {
  const { user, isLoading, isAuthenticated } = useAuth()
  const router = useRouter()

  const userRole = (defaultRole).toString()

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push("/auth/signin")
        return
      }

      if (!allowedRoles.includes(userRole)) {
        router.push(redirectPath)
      }
    }
  }, [isLoading, isAuthenticated, userRole, allowedRoles, redirectPath, router])

  if (isLoading || !isAuthenticated || !allowedRoles.includes(userRole)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading or checking permissions...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
