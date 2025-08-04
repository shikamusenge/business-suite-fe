import VerifyEmailClientPage from "./VerifyEmailClientPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Verify Email - Hotel Management",
  description: "Verify your email address for the hotel management system.",
  keywords: ["email verification", "verify", "hotel management", "account"],
  openGraph: {
    title: "Verify Email - Hotel Management",
    description: "Verify your email address for the hotel management system.",
    url: "https://your-hotel-app.com/auth/verify-email",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Verify Email - Hotel Management",
    description: "Verify your email address for the hotel management system.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/auth/verify-email",
  },
}

export default function VerifyEmailPage() {
  return <VerifyEmailClientPage />
}
