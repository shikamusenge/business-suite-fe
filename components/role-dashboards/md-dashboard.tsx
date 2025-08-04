"use client"

import { CardDescription } from "@/components/ui/card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  DollarSign,
  Users,
  Building2,
  BarChart3,
  Target,
  Award,
  Globe,
  Briefcase,
  Shield,
} from "lucide-react"
import Link from "next/link"

interface User {
  name: string
  email?: string
  id?: string
}

interface MDDashboardProps {
  user: User
}

export function MDDashboard({ user }: MDDashboardProps) {
  const executiveStats = [
    {
      title: "Total Revenue",
      value: "$2.4M",
      change: "+15%",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Properties",
      value: "12",
      change: "+2%",
      icon: Building2,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Staff",
      value: "450",
      change: "+8%",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Occupancy Rate",
      value: "87%",
      change: "+5%",
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  const quickActions = [
    {
      title: "Executive Reports",
      description: "View comprehensive business reports",
      icon: BarChart3,
      color: "bg-blue-500",
    },
    {
      title: "Strategic Planning",
      description: "Review and set business objectives",
      icon: Target,
      color: "bg-green-500",
    },
    {
      title: "Performance Review",
      description: "Analyze property performance",
      icon: Award,
      color: "bg-purple-500",
    },
    {
      title: "Market Analysis",
      description: "Review market trends and competition",
      icon: Globe,
      color: "bg-orange-500",
    },
  ]

  const keyMetrics = [
    {
      metric: "Average Daily Rate",
      value: "$185",
      trend: "+12%",
      status: "positive",
    },
    {
      metric: "Revenue Per Room",
      value: "$161",
      trend: "+8%",
      status: "positive",
    },
    {
      metric: "Customer Satisfaction",
      value: "4.7/5",
      trend: "+0.2",
      status: "positive",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Executive Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {executiveStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p
                    className={`text-sm ${stat.change.startsWith("+") ? "text-green-600" : stat.change.startsWith("-") ? "text-red-600" : "text-muted-foreground"}`}
                  >
                    {stat.change} from last quarter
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
              <CardTitle>Executive Functions</CardTitle>
              <CardDescription>Strategic management and business oversight</CardDescription>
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

        {/* Key Metrics */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Key Performance Indicators</CardTitle>
              <CardDescription>Critical business metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {keyMetrics.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground text-sm">{metric.metric}</h4>
                    <p className="text-lg font-bold text-foreground">{metric.value}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-green-100 text-green-800 text-xs">{metric.trend}</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* New Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Overall Performance</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">View Key Metrics</div>
              <p className="text-xs text-muted-foreground">Access high-level business insights.</p>
            </CardContent>
          </Card>

          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Staff Management</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">Oversee Workforce</div>
              <p className="text-xs text-muted-foreground">Monitor staff performance and HR functions.</p>
            </CardContent>
          </Card>

          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Strategic Planning</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">Develop Business Strategy</div>
              <p className="text-xs text-muted-foreground">Access tools for long-term hotel planning.</p>
            </CardContent>
          </Card>

          <Link href="/settings/security" className="hover:shadow-lg transition-shadow">
            <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-foreground">Security & Compliance</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">Ensure Data Safety</div>
                <p className="text-xs text-muted-foreground">Review and manage hotel security protocols.</p>
              </CardContent>
            </Card>
          </Link>

          {/* Add more MD specific cards here */}
        </div>
      </div>
    </div>
  )
}
