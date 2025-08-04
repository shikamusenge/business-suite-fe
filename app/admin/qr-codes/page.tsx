import type { Metadata } from "next"
import QrCodesClientPage from "./QrCodesClientPage"

export const metadata: Metadata = {
  title: "QR Code Management - Hotel Management",
  description: "Manage QR codes for hotel tables to enable guest ordering.",
  keywords: ["QR codes", "table management", "guest ordering", "hotel administration"],
  openGraph: {
    title: "QR Code Management - Hotel Management",
    description: "Manage QR codes for hotel tables to enable guest ordering.",
    url: "https://your-hotel-app.com/admin/qr-codes",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QR Code Management - Hotel Management",
    description: "Manage QR codes for hotel tables to enable guest ordering.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/admin/qr-codes",
  },
}

export default function QrCodesPage() {
  return <QrCodesClientPage />
}
