"use client"

import { CardDescription } from "@/components/ui/card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, Users, QrCode, ClipboardList, DollarSign, Shield } from "lucide-react"
import Link from "next/link"

interface User {
  name: string
  email?: string
  id?: string
}

interface SuperAdminDashboardProps {
  user: User
}

export function SuperAdminDashboard({ user }: SuperAdminDashboardProps) {
  const systemStats = [
    {
      title: "Total Users",
      value: "1,247",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Active Hotels",
      value: "89",
      change: "+5%",
      icon: Package,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "System Uptime",
      value: "99.9%",
      change: "0%",
      icon: Shield,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Security Alerts",
      value: "3",
      change: "-50%",
      icon: DollarSign,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
  ]

  const systemAlerts = [
    {
      title: "Database Backup Completed",
      description: "Daily backup completed successfully at 2:00 AM",
      type: "success",
      time: "2 hours ago",
    },
    {
      title: "High CPU Usage Detected",
      description: "Server load is at 85% - monitoring required",
      type: "warning",
      time: "30 minutes ago",
    },
    {
      title: "Failed Login Attempts",
      description: "Multiple failed login attempts from IP 192.168.1.100",
      type: "error",
      time: "1 hour ago",
    },
  ]

  const quickActions = [
    {
      title: "User Management",
      description: "Manage system users and permissions",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "System Settings",
      description: "Configure global system settings",
      icon: Package,
      color: "bg-green-500",
    },
    {
      title: "Security Center",
      description: "Monitor security and access logs",
      icon: Shield,
      color: "bg-red-500",
    },
    {
      title: "Database Admin",
      description: "Database management and monitoring",
      icon: DollarSign,
      color: "bg-purple-500",
    },
  ]

  return (
    <div className="space-y-6">
      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$45,231.89</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">2,350</div>
            <p className="text-xs text-muted-foreground">+180 since last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">New Orders</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">+12,234</div>
            <p className="text-xs text-muted-foreground">+19% from last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Inventory Value</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$150,000</div>
            <p className="text-xs text-muted-foreground">-5% from last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Occupancy Rate</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">78%</div>
            <p className="text-xs text-muted-foreground">+3% from last month</p>
          </CardContent>
        </Card>
        {systemStats.slice(1).map((stat, index) => (
          <Card key={index + 1}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p
                    className={`text-sm ${stat.change.startsWith("+") ? "text-green-600" : stat.change.startsWith("-") ? "text-red-600" : "text-muted-foreground"}`}
                  >
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-full`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>System Administration</CardTitle>
              <CardDescription>Core system management functions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-4 justify-start hover:bg-accent bg-background"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`${action.color} p-2 rounded-full`}>
                        <action.icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="text-left">
                        <h3 className="font-medium text-foreground">{action.title}</h3>
                        <p className="text-sm text-muted-foreground">{action.description}</p>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Alerts */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>System Alerts</CardTitle>
              <CardDescription>Recent system events and notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {systemAlerts.map((alert, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg bg-muted">
                  <div
                    className={`p-1 rounded-full ${
                      alert.type === "success"
                        ? "bg-green-100"
                        : alert.type === "warning"
                          ? "bg-yellow-100"
                          : "bg-red-100"
                    }`}
                  >
                    <Package
                      className={`h-4 w-4 ${
                        alert.type === "success"
                          ? "text-green-600"
                          : alert.type === "warning"
                            ? "text-yellow-600"
                            : "text-red-600"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground text-sm">{alert.title}</h4>
                    <p className="text-sm text-muted-foreground">{alert.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Additional Super Admin Specific Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/products">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Product Management</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Manage Inventory</div>
              <p className="text-xs text-muted-foreground">Add, edit, and track all hotel products.</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/staff/orders">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Order Management</CardTitle>
              <ClipboardList className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Oversee All Orders</div>
              <p className="text-xs text-muted-foreground">Track and manage guest orders in real-time.</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/qr-codes">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">QR Code Management</CardTitle>
              <QrCode className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Generate Table QR Codes</div>
              <p className="text-xs text-muted-foreground">Create and manage QR codes for table ordering.</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/roles">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">User & Role Management</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Control Access</div>
              <p className="text-xs text-muted-foreground">Manage user accounts and assign roles.</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/settings/security">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Security Settings</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Enhance Account Security</div>
              <p className="text-xs text-muted-foreground">Configure 2FA and other security features.</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
