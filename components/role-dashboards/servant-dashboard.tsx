"use client"

import { CardDescription } from "@/components/ui/card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  MessageSquare,
  Utensils,
  Bed,
  BellRing,
} from "lucide-react"
import Link from "next/link"

interface User {
  name: string
  email?: string
  id?: string
}

interface ServantDashboardProps {
  user: User
}

export function ServantDashboard({ user }: ServantDashboardProps) {
  const taskStats = [
    {
      title: "Today's Tasks",
      value: "8",
      change: "0%",
      icon: ClipboardList,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Completed",
      value: "5",
      change: "+25%",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "In Progress",
      value: "2",
      change: "0%",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Pending",
      value: "1",
      change: "-50%",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
  ]

  const quickActions = [
    {
      title: "View Tasks",
      description: "Check assigned tasks and priorities",
      icon: ClipboardList,
      color: "bg-blue-500",
    },
    {
      title: "Update Status",
      description: "Mark tasks as completed",
      icon: CheckCircle,
      color: "bg-green-500",
    },
    {
      title: "Request Help",
      description: "Contact supervisor for assistance",
      icon: MessageSquare,
      color: "bg-purple-500",
    },
    {
      title: "View Schedule",
      description: "Check today's work schedule",
      icon: Calendar,
      color: "bg-orange-500",
    },
  ]

  const assignedTasks = [
    {
      task: "Clean Room 205",
      location: "2nd Floor",
      priority: "high",
      status: "pending",
      time: "10:00 AM",
    },
    {
      task: "Restock Minibar - Room 301",
      location: "3rd Floor",
      priority: "medium",
      status: "in-progress",
      time: "11:30 AM",
    },
    {
      task: "Laundry Collection",
      location: "Laundry Room",
      priority: "low",
      status: "completed",
      time: "9:00 AM",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Task Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {taskStats.map((stat, index) => (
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
              <CardTitle>Daily Operations</CardTitle>
              <CardDescription>Manage your tasks and daily activities</CardDescription>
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

        {/* Assigned Tasks */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Today's Tasks</CardTitle>
              <CardDescription>Your assigned tasks and schedule</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {assignedTasks.map((task, index) => (
                <div key={index} className="p-3 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Badge
                        className={`text-xs ${
                          task.priority === "high"
                            ? "bg-red-100 text-red-800"
                            : task.priority === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {task.priority}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{task.time}</span>
                    </div>
                    {task.status === "completed" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : task.status === "in-progress" ? (
                      <Clock className="h-4 w-4 text-blue-500" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-orange-500" />
                    )}
                  </div>
                  <h4 className="font-medium text-foreground text-sm">{task.task}</h4>
                  <div className="flex items-center space-x-1 mt-1">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">{task.location}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* New Orders */}
        <Link href="/staff/orders">
          <Card className="hover:shadow-lg transition-shadow bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">New Orders</CardTitle>
              <Utensils className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">View Pending Orders</div>
              <p className="text-xs text-muted-foreground">See all new food and beverage requests.</p>
            </CardContent>
          </Card>
        </Link>

        {/* Room Service Requests */}
        <Card className="hover:shadow-lg transition-shadow bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Room Service Requests</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">Handle Guest Needs</div>
            <p className="text-xs text-muted-foreground">Manage requests for room service and amenities.</p>
          </CardContent>
        </Card>

        {/* Guest Notifications */}
        <Card className="hover:shadow-lg transition-shadow bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Guest Notifications</CardTitle>
            <BellRing className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">Respond to Alerts</div>
            <p className="text-xs text-muted-foreground">Receive and respond to guest calls and alerts.</p>
          </CardContent>
        </Card>

        {/* Tables Cleaned */}
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Tables Cleaned</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">12</div>
            <p className="text-xs text-muted-foreground">Ready for next guests</p>
          </CardContent>
        </Card>

        {/* Average Order Time */}
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Average Order Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">15 min</div>
            <p className="text-xs text-muted-foreground">From order to delivery</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
