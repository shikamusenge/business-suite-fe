import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Guest Access - Hotel Management",
  description: "Access guest services and information for your hotel stay.",
  keywords: ["guest", "hotel guest", "guest services", "hotel information"],
  openGraph: {
    title: "Guest Access - Hotel Management",
    description: "Access guest services and information for your hotel stay.",
    url: "https://your-hotel-app.com/guest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Access - Hotel Management",
    description: "Access guest services and information for your hotel stay.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/guest",
  },
}

export default function GuestPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <AnimatedBackground />
      <GlassCard className="w-full max-w-lg text-center">
        <CardHeader>
          <CardTitle className="text-4xl font-bold">Welcome, Guest!</CardTitle>
          <CardDescription className="mt-2 text-lg">
            Explore our services and make your stay more comfortable.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-md text-gray-700 dark:text-gray-300">
            Scan a QR code on your table to view the menu and place an order, or browse general hotel information.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/guest/menu">View Menu</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/guest/info">Hotel Info</Link>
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
  )
}
