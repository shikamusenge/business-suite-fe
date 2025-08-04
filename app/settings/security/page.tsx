import { SecuritySettings } from "@/components/security-settings"
import { PermissionGuard } from "@/components/permission-guard"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Security Settings - Hotel Management",
  description: "Manage your account security settings, including two-factor authentication.",
  keywords: ["security", "settings", "2FA", "password", "email", "hotel management"],
  openGraph: {
    title: "Security Settings - Hotel Management",
    description: "Manage your account security settings, including two-factor authentication.",
    url: "https://your-hotel-app.com/settings/security",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Settings - Hotel Management",
    description: "Manage your account security settings, including two-factor authentication.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/settings/security",
  },
}

export default function SecurityPage() {
  return (
    <PermissionGuard
      allowedRoles={[
        "super-admin",
        "admin",
        "procurement",
        "storekeeper",
        "supervisor",
        "accountant",
        "servant",
        "md",
        "support",
      ]}
    >
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Security Settings</h1>
        <SecuritySettings />
      </div>
    </PermissionGuard>
  )
}
