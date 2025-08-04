import type { Metadata } from "next"
import TableMenuClientPage from "./TableMenuClientPage"

// Metadata for the page (will be exported from a server component wrapper if this were client-only)
// For demonstration, keeping it here. In a real app, this would be in a separate page.tsx server component.
export const metadata: Metadata = {
  title: "Table Menu - Hotel Management",
  description: "View the menu and place orders for your table.",
  keywords: ["table menu", "hotel menu", "order food", "guest services"],
  openGraph: {
    title: "Table Menu - Hotel Management",
    description: "View the menu and place orders for your table.",
    url: "https://your-hotel-app.com/table/[id]", // Dynamic URL
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Table Menu - Hotel Management",
    description: "View the menu and place orders for your table.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/table/[id]", // Dynamic URL
  },
}

export default function TableMenuPage() {
  return <TableMenuClientPage />
}
