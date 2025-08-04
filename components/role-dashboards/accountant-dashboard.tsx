"use client"

import { CardDescription } from "@/components/ui/card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Receipt,
  FileText,
  Calculator,
  PieChart,
  Banknote,
  BarChart,
} from "lucide-react"
import Link from "next/link"

interface User {
  name: string
  email?: string
  id?: string
}

interface AccountantDashboardProps {
  user: User
}

export function AccountantDashboard({ user }: AccountantDashboardProps) {
  const financialStats = [
    {
      title: "Monthly Revenue",
      value: "$125,450",
      change: "+12%",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Monthly Expenses",
      value: "$78,230",
      change: "-5%",
      icon: TrendingDown,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
    {
      title: "Net Profit",
      value: "$47,220",
      change: "+18%",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Pending Invoices",
      value: "23",
      change: "+3%",
      icon: Receipt,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  const quickActions = [
    {
      title: "Generate Invoice",
      description: "Create new customer invoice",
      icon: Receipt,
      color: "bg-blue-500",
    },
    {
      title: "Financial Reports",
      description: "Generate P&L and balance sheets",
      icon: FileText,
      color: "bg-green-500",
    },
    {
      title: "Expense Analysis",
      description: "Analyze spending patterns",
      icon: PieChart,
      color: "bg-purple-500",
    },
    {
      title: "Tax Calculations",
      description: "Calculate taxes and compliance",
      icon: Calculator,
      color: "bg-orange-500",
    },
  ]

  const recentTransactions = [
    {
      description: "Room Service Revenue",
      amount: "+$1,250",
      type: "income",
      date: "Today",
    },
    {
      description: "Supplier Payment - Fresh Foods",
      amount: "-$2,450",
      type: "expense",
      date: "Yesterday",
    },
    {
      description: "Conference Room Booking",
      amount: "+$850",
      type: "income",
      date: "2 days ago",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {financialStats.map((stat, index) => (
          <Card key={index}>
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
        {/* Accounts Receivable */}
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Accounts Receivable</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$75,000</div>
            <p className="text-xs text-muted-foreground">20 overdue</p>
          </CardContent>
        </Card>

        {/* Accounts Payable */}
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Accounts Payable</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$30,000</div>
            <p className="text-xs text-muted-foreground">5 upcoming payments</p>
          </CardContent>
        </Card>

        {/* Cash Flow */}
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Cash Flow</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$45,000</div>
            <p className="text-xs text-muted-foreground">Positive this month</p>
          </CardContent>
        </Card>

        {/* Profit Margin */}
        <Card className="bg-card/80 dark:bg-card/90 backdrop-blur-xl border-border/20 dark:border-border/50 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">Profit Margin</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">22%</div>
            <p className="text-xs text-muted-foreground">Target: 25%</p>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Financial Management</CardTitle>
              <CardDescription>Manage invoices, reports, and financial analysis</CardDescription>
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

        {/* Recent Transactions */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Latest financial activities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentTransactions.map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground text-sm">{transaction.description}</h4>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}>
                      {transaction.amount}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* New Cards */}
        <Link href="/staff/orders">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue Overview</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Track Income</div>
              <p className="text-xs text-muted-foreground">Monitor daily, weekly, and monthly revenue.</p>
            </CardContent>
          </Card>
        </Link>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expense Tracking</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Manage Costs</div>
            <p className="text-xs text-muted-foreground">Record and categorize all hotel expenses.</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Financial Reports</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Generate Reports</div>
            <p className="text-xs text-muted-foreground">Access detailed financial statements.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
