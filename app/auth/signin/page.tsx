import SignInClientPage from "./SignInClientPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign In - Hotel Management",
  description: "Sign in to your hotel management dashboard.",
  keywords: ["hotel management", "sign in", "login", "dashboard"],
  openGraph: {
    title: "Sign In - Hotel Management",
    description: "Sign in to your hotel management dashboard.",
    url: "https://your-hotel-app.com/auth/signin",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sign In - Hotel Management",
    description: "Sign in to your hotel management dashboard.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/auth/signin",
  },
}

export default function SignInPage() {
  return <SignInClientPage />
}
