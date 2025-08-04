"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import Link from "next/link"

export function SecuritySettings() {
  const { user, updatePassword, updateEmail, toggleTwoFactorAuth, isLoading } = useAuth()
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmNewPassword, setConfirmNewPassword] = useState("")
  const [newEmail, setNewEmail] = useState(user?.email || "")
  const [emailChangeLoading, setEmailChangeLoading] = useState(false)
  const [passwordChangeLoading, setPasswordChangeLoading] = useState(false)
  const [twoFactorLoading, setTwoFactorLoading] = useState(false)

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPassword !== confirmNewPassword) {
      toast.error("New passwords do not match.")
      return
    }
    setPasswordChangeLoading(true)
    try {
      await updatePassword(currentPassword, newPassword)
      toast.success("Password updated successfully!")
      setCurrentPassword("")
      setNewPassword("")
      setConfirmNewPassword("")
    } catch (error: any) {
      toast.error(`Failed to update password: ${error.message}`)
    } finally {
      setPasswordChangeLoading(false)
    }
  }

  const handleEmailChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setEmailChangeLoading(true)
    try {
      await updateEmail(newEmail)
      toast.success("Email update initiated. Please check your new email for verification.")
    } catch (error: any) {
      toast.error(`Failed to update email: ${error.message}`)
    } finally {
      setEmailChangeLoading(false)
    }
  }

  const handleTwoFactorToggle = async (checked: boolean) => {
    setTwoFactorLoading(true)
    try {
      await toggleTwoFactorAuth(checked)
      toast.success(`Two-factor authentication ${checked ? "enabled" : "disabled"} successfully!`)
      if (checked) {
        // Redirect to 2FA setup page if enabling
        window.location.href = "/auth/setup-2fa"
      }
    } catch (error: any) {
      toast.error(`Failed to toggle 2FA: ${error.message}`)
    } finally {
      setTwoFactorLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="ml-4 text-gray-600">Loading security settings...</p>
      </div>
    )
  }

  if (!user) {
    return <p className="text-red-500">You must be logged in to view security settings.</p>
  }

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
          <CardDescription>Update your account password.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="current-password">Current Password</Label>
              <Input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirm-new-password">Confirm New Password</Label>
              <Input
                id="confirm-new-password"
                type="password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" disabled={passwordChangeLoading}>
              {passwordChangeLoading ? "Updating..." : "Change Password"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change Email</CardTitle>
          <CardDescription>Update your account email address.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEmailChange} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="new-email">New Email</Label>
              <Input
                id="new-email"
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                required
              />
            </div>
            <Button type="submit" disabled={emailChangeLoading}>
              {emailChangeLoading ? "Updating..." : "Change Email"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Two-Factor Authentication (2FA)</CardTitle>
          <CardDescription>Add an extra layer of security to your account.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <Label htmlFor="two-factor-auth">Enable 2FA</Label>
          <Switch
            id="two-factor-auth"
            checked={user.twoFactorEnabled}
            onCheckedChange={handleTwoFactorToggle}
            disabled={twoFactorLoading}
          />
        </CardContent>
        {user.twoFactorEnabled && (
          <CardContent className="pt-0">
            <p className="text-sm text-muted-foreground">
              2FA is currently enabled. You will be prompted for a code from your authenticator app upon login.
            </p>
            <Button variant="outline" className="mt-4 bg-transparent" asChild>
              <Link href="/auth/setup-2fa">Re-setup 2FA</Link>
            </Button>
          </CardContent>
        )}
        {!user.twoFactorEnabled && (
          <CardContent className="pt-0">
            <p className="text-sm text-muted-foreground">
              2FA is currently disabled. Enable it to enhance your account security.
            </p>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
