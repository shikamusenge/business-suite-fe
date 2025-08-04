import RoleSelector from "@/components/role-selector"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Select Role - Hotel Management",
  description: "Select your role to access the appropriate dashboard.",
  keywords: ["role selection", "user roles", "hotel management", "dashboard access"],
  openGraph: {
    title: "Select Role - Hotel Management",
    description: "Select your role to access the appropriate dashboard.",
    url: "https://your-hotel-app.com/roles",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Select Role - Hotel Management",
    description: "Select your role to access the appropriate dashboard.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/roles",
  },
}

export default function RolesPage() {
  return <RoleSelector />
}
