import Setup2FAClientPage from "./Setup2FAClientPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Setup 2FA - Hotel Management",
  description: "Set up two-factor authentication for enhanced account security.",
  keywords: ["2FA", "two-factor authentication", "security", "hotel management"],
  openGraph: {
    title: "Setup 2FA - Hotel Management",
    description: "Set up two-factor authentication for enhanced account security.",
    url: "https://your-hotel-app.com/auth/setup-2fa",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Setup 2FA - Hotel Management",
    description: "Set up two-factor authentication for enhanced account security.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/auth/setup-2fa",
  },
}

export default function Setup2FAPage() {
  return <Setup2FAClientPage />
}
