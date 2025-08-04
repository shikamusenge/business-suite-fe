"use client"

import { useParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import type { MenuItem } from "@/types/menu"
import { MenuDisplay } from "@/components/menu-display"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function TableMenuClientPage() {
  const params = useParams()
  const tableId = params.id as string

  const {
    data: menuItems,
    isLoading,
    error,
  } = useQuery<MenuItem[]>({
    queryKey: ["menuItems", tableId],
    queryFn: async () => {
      const response = await fetch(`/api/menu/${tableId}`)
      if (!response.ok) {
        throw new Error("Failed to fetch menu items")
      }
      return response.json()
    },
    enabled: !!tableId, // Only run query if tableId is available
  })

  if (!tableId) {
    return (
      <div className="relative flex min-h-screen items-center justify-center p-4">
        <AnimatedBackground />
        <GlassCard className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Invalid Table</CardTitle>
            <CardDescription>No table ID provided. Please scan a valid QR code or use a direct link.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/">Go to Home</Link>
            </Button>
          </CardContent>
        </GlassCard>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="ml-4 text-gray-600">Loading menu for Table {tableId}...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">Error loading menu: {error.message}</div>
    )
  }

  return (
    <div className="relative min-h-screen p-4">
      <AnimatedBackground />
      <div className="container mx-auto py-8">
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" asChild>
            <Link href="/guest">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Guest Home
            </Link>
          </Button>
          <h1 className="text-4xl font-bold text-center flex-grow">Menu for Table {tableId}</h1>
          <div className="w-24"></div> {/* Spacer to balance the back button */}
        </div>

        {menuItems && menuItems.length > 0 ? (
          <MenuDisplay menuItems={menuItems} tableId={tableId} />
        ) : (
          <GlassCard className="w-full max-w-2xl mx-auto text-center p-8">
            <CardTitle>No Menu Items Available</CardTitle>
            <CardDescription className="mt-2">
              It looks like there are no menu items configured for this table yet.
            </CardDescription>
          </GlassCard>
        )}
      </div>
    </div>
  )
}
