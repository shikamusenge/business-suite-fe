"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import { Home, Package, Users, QrCode, ClipboardList, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { MenuIcon } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { LogoutButton } from "./logout-button"

interface NavItem {
  href: string
  label: string
  icon: React.ElementType
  roles: string[]
}

const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: Home,
    roles: [
      "super-admin",
      "admin",
      "md",
      "supervisor",
      "accountant",
      "procurement",
      "storekeeper",
      "servant",
      "support",
    ],
  },
  {
    href: "/products",
    label: "Products",
    icon: Package,
    roles: ["super-admin", "admin", "procurement", "storekeeper"],
  },
  {
    href: "/staff/orders",
    label: "Orders",
    icon: ClipboardList,
    roles: ["super-admin", "admin", "supervisor", "servant", "accountant"],
  },
  { href: "/admin/qr-codes", label: "QR Codes", icon: QrCode, roles: ["super-admin", "admin"] },
  { href: "/roles", label: "Roles", icon: Users, roles: ["super-admin", "admin"] },
  {
    href: "/settings/security",
    label: "Security",
    icon: Shield,
    roles: [
      "super-admin",
      "admin",
      "md",
      "supervisor",
      "accountant",
      "procurement",
      "storekeeper",
      "servant",
      "support",
    ],
  },
  // Add more navigation items as needed
]

export function RoleBasedNavigation() {
  const { user, isLoading, isAuthenticated } = useAuth()
  const pathname = usePathname()

  if (isLoading || !isAuthenticated) {
    return null // Don't render navigation until auth state is known
  }

  // const filteredNavItems = navItems.filter((item) => user && item.roles.includes(user.role))
  const filteredNavItems = navItems.filter((item) => user && item.roles.includes("super-admin"))

  return (
    <>
      {/* Desktop Navigation */}
      <aside className="hidden md:flex flex-col w-64 bg-gray-100 dark:bg-gray-900 border-r dark:border-gray-800 p-4">
        <div className="flex items-center justify-between mb-6">
          <Link href="/dashboard" className="text-2xl font-bold text-gray-900 dark:text-white">
            HotelApp
          </Link>
          <ThemeToggle />
        </div>
        <nav className="flex-1 space-y-2">
          {filteredNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-gray-900 dark:text-gray-50 transition-all hover:bg-gray-200 dark:hover:bg-gray-800",
                pathname === item.href && "bg-gray-200 dark:bg-gray-800",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-4 border-t dark:border-gray-800">
          <LogoutButton />
        </div>
      </aside>

      {/* Mobile Navigation */}
      <header className="flex md:hidden h-16 items-center gap-4 border-b bg-gray-100 dark:bg-gray-900 px-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0 bg-transparent">
              <MenuIcon className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <Link href="/dashboard" className="text-2xl font-bold text-gray-900 dark:text-white">
                HotelApp
              </Link>
              <ThemeToggle />
            </div>
            <nav className="grid gap-2 text-lg font-medium flex-1">
              {filteredNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-gray-900 dark:text-gray-50 hover:bg-gray-200 dark:hover:bg-gray-800",
                    pathname === item.href && "bg-gray-200 dark:bg-gray-800",
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-4 border-t dark:border-gray-800">
              <LogoutButton />
            </div>
          </SheetContent>
        </Sheet>
        <Link href="/dashboard" className="text-xl font-bold">
          HotelApp
        </Link>
      </header>
    </>
  )
}
