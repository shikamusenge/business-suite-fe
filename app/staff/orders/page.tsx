import ClientPage from "./ClientPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Order Management - Hotel Management",
  description: "Manage guest orders and update their status.",
  keywords: ["order management", "guest orders", "staff", "hotel operations"],
  openGraph: {
    title: "Order Management - Hotel Management",
    description: "Manage guest orders and update their status.",
    url: "https://your-hotel-app.com/staff/orders",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Order Management - Hotel Management",
    description: "Manage guest orders and update their status.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/staff/orders",
  },
}

export default function StaffOrdersPage() {
  return <ClientPage />
}
