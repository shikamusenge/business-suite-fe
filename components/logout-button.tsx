"use client"

import { useState } from "react"
import { LogOut, User } from "lucide-react"
import { useAuth, signOut } from "@/lib/auth-client"
import { LogoutModal } from "@/components/ui/logout-modal"
import { LogoutSuccess } from "@/components/ui/logout-success"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface LogoutButtonProps {
  variant?: "button" | "dropdown" | "sidebar"
  className?: string
}

export function LogoutButton({ variant = "button", className }: LogoutButtonProps) {
  const { user } = useAuth()
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleLogout = async () => {
    try {
      await signOut()
      setShowLogoutModal(false)
      setShowSuccess(true)
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const handleSuccessComplete = () => {
    setShowSuccess(false)
    window.location.href = "/"
  }

  if (variant === "dropdown") {
    return (
      <>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10 border-2 border-white/20">
                <AvatarFallback className="bg-gradient-to-br from-blue-600 to-green-600 text-white font-semibold">
                  {user?.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("") || "U"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-56 bg-popover/95 dark:bg-popover/90 backdrop-blur-sm border-border/20 dark:border-border/50"
            align="end"
            forceMount
          >
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name || "User"}</p>
                <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <a href="/settings/profile" className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Profile Settings</span>
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href="/settings/security" className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Security</span>
              </a>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer text-red-600 focus:text-red-600"
              onClick={() => setShowLogoutModal(true)}
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <LogoutModal
          isOpen={showLogoutModal}
          onClose={() => setShowLogoutModal(false)}
          onConfirm={handleLogout}
          userName={user?.name}
        />

        {showSuccess && <LogoutSuccess userName={user?.name} onComplete={handleSuccessComplete} />}
      </>
    )
  }

  if (variant === "sidebar") {
    return (
      <>
        <Button
          variant="ghost"
          onClick={() => setShowLogoutModal(true)}
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-destructive/10 hover:border-destructive/20 transition-all duration-300"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>

        <LogoutModal
          isOpen={showLogoutModal}
          onClose={() => setShowLogoutModal(false)}
          onConfirm={handleLogout}
          userName={user?.name}
        />

        {showSuccess && <LogoutSuccess userName={user?.name} onComplete={handleSuccessComplete} />}
      </>
    )
  }

  // Default button variant
  return (
    <>
      <Button
        variant="outline"
        onClick={() => setShowLogoutModal(true)}
        className={`bg-background/50 dark:bg-background/70 backdrop-blur-sm border-border/20 dark:border-border/50 hover:bg-destructive/10 hover:border-destructive/20 transition-all duration-300 ${className}`}
      >
        <LogOut className="mr-2 h-4 w-4" />
        Sign Out
      </Button>

      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        userName={user?.name}
      />

      {showSuccess && <LogoutSuccess userName={user?.name} onComplete={handleSuccessComplete} />}
    </>
  )
}
