"use client"

import { Badge } from "@/components/ui/badge"

import { Card } from "@/components/ui/card"

import { CardContent } from "@/components/ui/card"

import { CardDescription } from "@/components/ui/card"

import { CardTitle } from "@/components/ui/card"

import { CardHeader } from "@/components/ui/card"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { LogoutButton } from "@/components/logout-button"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { ThemeToggle } from "@/components/theme-toggle"
import { GlassCard } from "@/components/ui/glass-card"
import {
  Building2,
  Receipt,
  DollarSign,
  ShoppingCart,
  Users,
  BarChart3,
  Shield,
  CheckCircle,
  Star,
  ArrowRight,
} from "lucide-react"

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push("/dashboard")
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      <div className="relative z-10 bg-background/80 dark:bg-background/90 backdrop-blur-sm">
        {/* Header */}
        <header className="border-b bg-background/80 dark:bg-background/90 backdrop-blur-md sticky top-0 z-50">
          <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                HotelSuite Pro
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-muted-foreground hover:text-primary transition-colors">
                Features
              </Link>
              <Link href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">
                Pricing
              </Link>
              <Link href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">
                Reviews
              </Link>
              <Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Link href="/auth/signin">
                <Button
                  variant="ghost"
                  className="bg-background/50 dark:bg-background/70 backdrop-blur-sm border-border/20 dark:border-border/50 hidden md:inline-flex"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg">
                  Get Started
                </Button>
              </Link>
              <ThemeToggle />
              {/* Demo logout button for testing */}
              <LogoutButton variant="button" className="hidden" />
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <GlassCard className="bg-blue-100/80 text-blue-700 hover:bg-blue-100 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                        Complete Management Suite for{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                          Hotels & Restaurants
                        </span>
                      </CardTitle>
                      <CardDescription className="mt-2 text-lg">
                        Streamline your hotel operations with our comprehensive management solution.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-md text-gray-700 dark:text-gray-300">
                        Manage products, orders, staff roles, and more, all from one intuitive platform.
                      </p>
                      <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button asChild size="lg">
                          <Link href="/auth/signup">Get Started</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline">
                          <Link href="/auth/signin">Sign In</Link>
                        </Button>
                      </div>
                      <div className="mt-8 text-sm text-gray-600 dark:text-gray-400">
                        <Link href="/terms" className="hover:underline mx-2">
                          Terms of Service
                        </Link>
                        {" | "}
                        <Link href="/privacy" className="hover:underline mx-2">
                          Privacy Policy
                        </Link>
                      </div>
                    </CardContent>
                  </GlassCard>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/auth/signup">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white text-lg px-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      Start Free Trial
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-8 bg-white/50 backdrop-blur-sm border-white/20 hover:bg-white/70 transition-all duration-300"
                  >
                    Watch Demo
                  </Button>
                </div>

                <div className="flex items-center space-x-8 text-sm text-gray-500">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>14-day free trial</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Cancel anytime</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 shadow-2xl backdrop-blur-sm">
                  <Image
                    src="/placeholder.svg?height=400&width=600"
                    alt="HotelSuite Pro Dashboard"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Revenue Growth</p>
                      <p className="text-2xl font-bold text-green-600">+32%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Features Section */}
        <section id="features" className="py-20 bg-white/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center space-y-4 mb-16">
              <GlassCard className="bg-blue-100/80 text-blue-700 hover:bg-blue-100 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-3xl lg:text-4xl font-bold text-foreground">
                    Everything you need to manage your business
                  </CardTitle>
                  <CardDescription className="mt-2 text-lg">
                    Powerful tools designed specifically for hotels and restaurants to streamline operations and boost
                    profitability.
                  </CardDescription>
                </CardHeader>
              </GlassCard>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardHeader>
                  <div className="bg-blue-100 p-3 rounded-full w-fit">
                    <ShoppingCart className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">Smart Procurement</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Automate supplier management, purchase orders, and inventory tracking with AI-powered insights.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Automated reordering</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Supplier comparison</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Cost optimization</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardHeader>
                  <div className="bg-green-100 p-3 rounded-full w-fit">
                    <Receipt className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Digital Invoicing</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Create, send, and track invoices with automated payment reminders and multi-currency support.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Custom templates</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Payment tracking</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Tax compliance</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardHeader>
                  <div className="bg-purple-100 p-3 rounded-full w-fit">
                    <DollarSign className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle className="text-xl">Financial Management</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Complete financial oversight with real-time reporting, budgeting, and cash flow management.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Real-time analytics</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Budget planning</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Profit optimization</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardHeader>
                  <div className="bg-orange-100 p-3 rounded-full w-fit">
                    <BarChart3 className="h-6 w-6 text-orange-600" />
                  </div>
                  <CardTitle className="text-xl">Advanced Analytics</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Data-driven insights to optimize operations, reduce costs, and increase revenue.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Performance metrics</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Trend analysis</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Custom reports</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardHeader>
                  <div className="bg-red-100 p-3 rounded-full w-fit">
                    <Users className="h-6 w-6 text-red-600" />
                  </div>
                  <CardTitle className="text-xl">Team Collaboration</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Multi-user access with role-based permissions and real-time collaboration tools.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Role management</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Activity tracking</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Approval workflows</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardHeader>
                  <div className="bg-teal-100 p-3 rounded-full w-fit">
                    <Shield className="h-6 w-6 text-teal-600" />
                  </div>
                  <CardTitle className="text-xl">Security & Compliance</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Enterprise-grade security with compliance tools for hospitality industry regulations.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Data encryption</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Audit trails</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>GDPR compliant</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-blue-600/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid md:grid-cols-4 gap-8 text-center text-white">
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-blue-100">Hotels & Restaurants</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">$50M+</div>
                <div className="text-blue-100">Transactions Processed</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25%</div>
                <div className="text-blue-100">Average Cost Reduction</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">99.9%</div>
                <div className="text-blue-100">Uptime Guarantee</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-20 bg-muted/80 dark:bg-muted/90 backdrop-blur-sm">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center space-y-4 mb-16">
              <GlassCard className="bg-blue-100/80 text-blue-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-3xl lg:text-4xl font-bold text-foreground">
                    Loved by hospitality professionals
                  </CardTitle>
                </CardHeader>
              </GlassCard>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "HotelSuite Pro transformed our procurement process. We've reduced costs by 30% and eliminated
                    manual paperwork completely."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">SM</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Sarah Mitchell</div>
                      <div className="text-sm text-muted-foreground">GM, Grand Plaza Hotel</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "The financial insights are incredible. We can now make data-driven decisions that have boosted our
                    profitability significantly."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-semibold">MR</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Marco Rodriguez</div>
                      <div className="text-sm text-muted-foreground">Owner, Bella Vista Restaurant</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-card/80 dark:bg-card/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "Implementation was seamless and the support team is outstanding. Our entire finance team loves the
                    new workflow."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-semibold">JL</span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Jennifer Lee</div>
                      <div className="text-sm text-muted-foreground">CFO, Luxury Resort Chain</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 bg-white/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center space-y-4 mb-16">
              <GlassCard className="bg-blue-100/80 text-blue-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-3xl lg:text-4xl font-bold text-gray-900">
                    Simple, transparent pricing
                  </CardTitle>
                  <CardDescription className="mt-2 text-lg">
                    Choose the plan that fits your business size and needs
                  </CardDescription>
                </CardHeader>
              </GlassCard>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="border-2 border-gray-200 bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Starter</CardTitle>
                  <CardDescription>Perfect for small restaurants</CardDescription>
                  <div className="text-4xl font-bold text-gray-900 mt-4">
                    $49<span className="text-lg font-normal text-gray-500">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Up to 2 locations</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Basic procurement</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Invoice management</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Basic reporting</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Email support</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-transparent" variant="outline">
                    Start Free Trial
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-500 relative bg-white/80 backdrop-blur-sm">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-600 text-white">Most Popular</Badge>
                </div>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Professional</CardTitle>
                  <CardDescription>Ideal for growing hotel chains</CardDescription>
                  <div className="text-4xl font-bold text-gray-900 mt-4">
                    $149<span className="text-lg font-normal text-gray-500">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Up to 10 locations</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Advanced procurement</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Full financial suite</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Advanced analytics</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Priority support</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>API access</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Start Free Trial</Button>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-200 bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Enterprise</CardTitle>
                  <CardDescription>For large hotel groups</CardDescription>
                  <div className="text-4xl font-bold text-gray-900 mt-4">Custom</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Unlimited locations</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Custom integrations</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>White-label options</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Dedicated support</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>SLA guarantee</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Training & onboarding</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-transparent" variant="outline">
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container mx-auto px-4 lg:px-6 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-white">
                Ready to transform your hospitality business?
              </h2>
              <p className="text-xl text-blue-100">
                Join hundreds of hotels and restaurants already saving time and money with HotelSuite Pro.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/signup">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8">
                    Start Your Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 bg-transparent"
                >
                  Schedule Demo
                </Button>
              </div>
              <p className="text-sm text-blue-100">14-day free trial • No credit card required • Cancel anytime</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900/95 backdrop-blur-sm text-white py-16">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Building2 className="h-8 w-8 text-blue-400" />
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                    HotelSuite Pro
                  </span>
                </div>
                <p className="text-gray-400">
                  The complete management suite for hotels and restaurants. Streamline operations, reduce costs, and
                  boost profitability.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Integrations
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      API
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Help Center
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Status
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-white transition-colors">
                      Security
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400">© 2024 HotelSuite Pro. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cookies
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
