"use client"

import { CardDescription } from "@/components/ui/card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  MessageSquare,
  Mail,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Headphones,
  Headset,
  FileText,
} from "lucide-react"

interface User {
  name: string
  email?: string
  id?: string
}

interface SupportDashboardProps {
  user: User
}

export function SupportDashboard({ user }: SupportDashboardProps) {
  const supportStats = [
    {
      title: "Open Tickets",
      value: "23",
      change: "+5%",
      icon: MessageSquare,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Resolved Today",
      value: "18",
      change: "+12%",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Avg Response Time",
      value: "15 min",
      change: "-8%",
      icon: Clock,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Customer Rating",
      value: "4.8/5",
      change: "+0.2",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  const quickActions = [
    {
      title: "View Tickets",
      description: "Manage support tickets and requests",
      icon: MessageSquare,
      color: "bg-blue-500",
    },
    {
      title: "Live Chat",
      description: "Handle live customer inquiries",
      icon: Headphones,
      color: "bg-green-500",
    },
    {
      title: "Knowledge Base",
      description: "Update help articles and FAQs",
      icon: Mail,
      color: "bg-purple-500",
    },
    {
      title: "Escalate Issues",
      description: "Forward complex issues to specialists",
      icon: AlertTriangle,
      color: "bg-orange-500",
    },
  ]

  const recentTickets = [
    {
      id: "#2024-001",
      subject: "Room booking issue",
      priority: "high",
      status: "open",
      customer: "John Smith",
    },
    {
      id: "#2024-002",
      subject: "Payment processing error",
      priority: "medium",
      status: "in-progress",
      customer: "Sarah Johnson",
    },
    {
      id: "#2024-003",
      subject: "Account access problem",
      priority: "low",
      status: "resolved",
      customer: "Mike Wilson",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Support Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {supportStats.map((stat, index) => (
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
              <CardTitle>Support Tools</CardTitle>
              <CardDescription>Manage customer support and inquiries</CardDescription>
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

        {/* Recent Tickets */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Tickets</CardTitle>
              <CardDescription>Latest customer support requests</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentTickets.map((ticket, index) => (
                <div key={index} className="p-3 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono text-muted-foreground">{ticket.id}</span>
                      <Badge
                        className={`text-xs ${
                          ticket.priority === "high"
                            ? "bg-red-100 text-red-800"
                            : ticket.priority === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {ticket.priority}
                      </Badge>
                    </div>
                    {ticket.status === "resolved" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : ticket.status === "in-progress" ? (
                      <Clock className="h-4 w-4 text-blue-500" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                    )}
                  </div>
                  <h4 className="font-medium text-foreground text-sm">{ticket.subject}</h4>
                  <p className="text-xs text-muted-foreground mt-1">Customer: {ticket.customer}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Updated Support Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Open Tickets</CardTitle>
              <Headset className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">25</div>
              <p className="text-xs text-muted-foreground">5 high priority</p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Tickets Resolved</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">120</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Average Response Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">30 min</div>
              <p className="text-xs text-muted-foreground">For new tickets</p>
            </CardContent>
          </Card>
          <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Customer Feedback</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">95% Positive</div>
              <p className="text-xs text-muted-foreground">From recent surveys</p>
            </CardContent>
          </Card>
        </div>

        {/* Additional Support Tools */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Support Tickets</CardTitle>
              <Headset className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Manage Inquiries</div>
              <p className="text-xs text-muted-foreground">View and respond to all guest and staff support tickets.</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Live Chat</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Assist in Real-time</div>
              <p className="text-xs text-muted-foreground">Engage with users through live chat support.</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Knowledge Base</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Access Resources</div>
              <p className="text-xs text-muted-foreground">Find solutions and guides for common issues.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
