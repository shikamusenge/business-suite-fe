import ProductPageClient from "./ProductPageClient"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Product Management - Hotel Management",
  description: "Manage hotel products, inventory, and stock levels.",
  keywords: ["product management", "inventory", "stock", "hotel supplies"],
  openGraph: {
    title: "Product Management - Hotel Management",
    description: "Manage hotel products, inventory, and stock levels.",
    url: "https://your-hotel-app.com/products",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Management - Hotel Management",
    description: "Manage hotel products, inventory, and stock levels.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/products",
  },
}

export default function ProductsPage() {
  return <ProductPageClient />
}
