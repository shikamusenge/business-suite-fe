import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AuthProvider } from "@/components/auth-provider"
import { QueryProvider } from "@/components/query-provider"
import { RoleBasedNavigation } from "@/components/role-based-navigation"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Hotel Management App",
    template: "%s | Hotel Management App",
  },
  description: "A comprehensive hotel management system for efficient operations.",
  keywords: ["hotel", "management", "hospitality", "booking", "staff", "admin"],
  openGraph: {
    title: "Hotel Management App",
    description: "A comprehensive hotel management system for efficient operations.",
    url: "https://your-hotel-app.com",
    siteName: "Hotel Management App",
    images: [
      {
        url: "https://your-hotel-app.com/og-image.jpg", // Replace with your actual OG image
        width: 1200,
        height: 630,
        alt: "Hotel Management App Dashboard",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Management App",
    description: "A comprehensive hotel management system for efficient operations.",
    creator: "@yourhandle", // Replace with your Twitter handle
    images: ["https://your-hotel-app.com/twitter-image.jpg"], // Replace with your actual Twitter image
  },
  alternates: {
    canonical: "https://your-hotel-app.com",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <QueryProvider>
              <div className="flex min-h-screen">
                <RoleBasedNavigation />
                <main className="flex-1">{children}</main>
              </div>
            </QueryProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
