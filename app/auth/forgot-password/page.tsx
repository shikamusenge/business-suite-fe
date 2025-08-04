import type { Metadata } from "next"
import ForgotPasswordClientPage from "./ForgotPasswordClientPage"

// Metadata for the page (will be exported from a server component wrapper if this were client-only)
// For demonstration, keeping it here. In a real app, this would be in a separate page.tsx server component.
export const metadata: Metadata = {
  title: "Forgot Password - Hotel Management",
  description: "Reset your password for the hotel management system.",
  keywords: ["forgot password", "reset password", "hotel management", "account recovery"],
  openGraph: {
    title: "Forgot Password - Hotel Management",
    description: "Reset your password for the hotel management system.",
    url: "https://your-hotel-app.com/auth/forgot-password",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forgot Password - Hotel Management",
    description: "Reset your password for the hotel management system.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/auth/forgot-password",
  },
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordClientPage />
}
