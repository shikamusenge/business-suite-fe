"use client"

import { CardDescription } from "@/components/ui/card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Package,
  TrendingDown,
  AlertTriangle,
  BarChart3,
  Truck,
  Archive,
  Warehouse,
  CheckCircle,
  XCircle,
  History,
} from "lucide-react"
import Link from "next/link"

interface User {
  name: string
  email?: string
  id?: string
}

interface StorekeeperDashboardProps {
  user: User
}

export function StorekeeperDashboard({ user }: StorekeeperDashboardProps) {
  const inventoryStats = [
    {
      title: "Total Items",
      value: "1,234",
      change: "+5%",
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Low Stock Items",
      value: "23",
      change: "+15%",
      icon: TrendingDown,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
    {
      title: "Received Today",
      value: "45",
      change: "+8%",
      icon: Truck,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Issued Today",
      value: "67",
      change: "-3%",
      icon: Archive,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  const quickActions = [
    {
      title: "Stock Issue",
      description: "Issue items from inventory",
      icon: Archive,
      color: "bg-blue-500",
    },
    {
      title: "Receive Stock",
      description: "Record incoming inventory",
      icon: Truck,
      color: "bg-green-500",
    },
    {
      title: "Stock Count",
      description: "Perform inventory count",
      icon: BarChart3,
      color: "bg-purple-500",
    },
    {
      title: "Low Stock Report",
      description: "Generate reorder report",
      icon: AlertTriangle,
      color: "bg-orange-500",
    },
  ]

  const lowStockItems = [
    {
      name: "Toilet Paper",
      current: "12",
      minimum: "50",
      status: "critical",
    },
    {
      name: "Bed Sheets",
      current: "25",
      minimum: "40",
      status: "low",
    },
    {
      name: "Cleaning Supplies",
      current: "8",
      minimum: "30",
      status: "critical",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Inventory Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {inventoryStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p
                    className={`text-sm ${stat.change.startsWith("+") ? "text-green-600" : stat.change.startsWith("-") ? "text-red-600" : "text-muted-foreground"}`}
                  >
                    {stat.change} from yesterday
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
              <CardTitle>Inventory Management</CardTitle>
              <CardDescription>Manage stock levels, issues, and receipts</CardDescription>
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

        {/* Low Stock Alerts */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Low Stock Alerts</CardTitle>
              <CardDescription>Items requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {lowStockItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-foreground text-sm">{item.name}</h4>
                      <Badge
                        className={`text-xs ${
                          item.status === "critical" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {item.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Current: {item.current} | Min: {item.minimum}
                    </p>
                  </div>
                  <AlertTriangle
                    className={`h-4 w-4 ${item.status === "critical" ? "text-red-500" : "text-yellow-500"}`}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Additional Inventory Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Items in Stock</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">5,200</div>
              <p className="text-xs text-muted-foreground">Across all categories</p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Incoming Deliveries</CardTitle>
              <Warehouse className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">7</div>
              <p className="text-xs text-muted-foreground">Expected today</p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Stock Checks Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">18</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Expired Items</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">3</div>
              <p className="text-xs text-muted-foreground">Requires disposal</p>
            </CardContent>
          </Card>

          {/* New Cards */}
          <Link href="/products">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Product Inventory</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Manage Stock</div>
                <p className="text-xs text-muted-foreground">Update quantities and product details.</p>
              </CardContent>
            </Card>
          </Link>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Warehouse Operations</CardTitle>
              <Warehouse className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Track Storage</div>
              <p className="text-xs text-muted-foreground">Monitor items entering and leaving storage.</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Stock History</CardTitle>
              <History className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Review Movements</div>
              <p className="text-xs text-muted-foreground">View past stock adjustments and transfers.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
