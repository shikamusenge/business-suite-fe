"use client"

import { useAuth } from "@/lib/auth-client"
import { SuperAdminDashboard } from "./role-dashboards/super-admin-dashboard"
import { AdminDashboard } from "./role-dashboards/admin-dashboard"
import { ProcurementDashboard } from "./role-dashboards/procurement-dashboard"
import { StorekeeperDashboard } from "./role-dashboards/storekeeper-dashboard"
import { SupervisorDashboard } from "./role-dashboards/supervisor-dashboard"
import { AccountantDashboard } from "./role-dashboards/accountant-dashboard"
import { ServantDashboard } from "./role-dashboards/servant-dashboard"
import { MDDashboard } from "./role-dashboards/md-dashboard"
import { SupportDashboard } from "./role-dashboards/support-dashboard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function RoleDashboard() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="ml-4 text-gray-600">Loading dashboard...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <Card className="p-8">
          <CardHeader>
            <CardTitle className="text-3xl">Access Denied</CardTitle>
            <CardDescription>You must be logged in to view the dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/auth/signin">Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderDashboard = () => {
    switch (user.name) {
      case "super-admin":
        return <SuperAdminDashboard user={user} />
      case "admin":
        return <AdminDashboard user={user} />
      case "procurement":
        return <ProcurementDashboard user={user} />
      case "storekeeper":
        return <StorekeeperDashboard user={user} />
      case "supervisor":
        return <SupervisorDashboard user={user} />
      case "accountant":
        return <AccountantDashboard user={user} />
      case "servant":
        return <ServantDashboard user={user} />
      case "md":
        return <MDDashboard user={user} />
      case "support":
        return <SupportDashboard user={user} />
        case "support":
          return (
            <Card className="p-8 text-center">
            <CardHeader>
              <CardTitle className="text-3xl">Welcome, {user.name || user.email}!</CardTitle>
              <CardDescription>Your role ({user.name}) does not have a specific dashboard view yet.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-lg">Please contact your administrator for more information.</p>
            </CardContent>
          </Card>
        )
        default: <SuperAdminDashboard user={user} />
      }
    }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Welcome, {user.name || user.email}!</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Your current role: <span className="font-semibold capitalize">{user.name.replace("-", " ")}</span>
      </p>
      {renderDashboard()}
    </div>
  )
}
