import { PermissionGuard } from "@/components/permission-guard"
import { RoleDashboard } from "@/components/role-dashboard"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Dashboard - Hotel Management",
  description: "Your personalized dashboard for hotel operations.",
  keywords: ["dashboard", "hotel operations", "management", "overview"],
  openGraph: {
    title: "Dashboard - Hotel Management",
    description: "Your personalized dashboard for hotel operations.",
    url: "https://your-hotel-app.com/dashboard",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dashboard - Hotel Management",
    description: "Your personalized dashboard for hotel operations.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/dashboard",
  },
}

export default function DashboardPage() {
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
      <RoleDashboard />
    </PermissionGuard>
  )
}
