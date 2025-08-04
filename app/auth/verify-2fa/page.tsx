import Verify2FAClientPage from "./Verify2FAClientPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Verify 2FA - Hotel Management",
  description: "Verify your two-factor authentication to access your account.",
  keywords: ["2FA", "two-factor authentication", "verify", "security", "hotel management"],
  openGraph: {
    title: "Verify 2FA - Hotel Management",
    description: "Verify your two-factor authentication to access your account.",
    url: "https://your-hotel-app.com/auth/verify-2fa",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Verify 2FA - Hotel Management",
    description: "Verify your two-factor authentication to access your account.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/auth/verify-2fa",
  },
}

export default function Verify2FAPage() {
  return <Verify2FAClientPage />
}
