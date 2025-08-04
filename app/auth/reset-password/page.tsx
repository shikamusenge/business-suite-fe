import type { Metadata } from "next"
import ResetPasswordClientPage from "./ResetPasswordClientPage"

// Metadata for the page (will be exported from a server component wrapper if this were client-only)
// For demonstration, keeping it here. In a real app, this would be in a separate page.tsx server component.
export const metadata: Metadata = {
  title: "Reset Password - Hotel Management",
  description: "Set a new password for your hotel management account.",
  keywords: ["reset password", "new password", "hotel management", "account security"],
  openGraph: {
    title: "Reset Password - Hotel Management",
    description: "Set a new password for your hotel management account.",
    url: "https://your-hotel-app.com/auth/reset-password",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reset Password - Hotel Management",
    description: "Set a new password for your hotel management account.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/auth/reset-password",
  },
}

export default function ResetPasswordPage() {
  return <ResetPasswordClientPage />
}
