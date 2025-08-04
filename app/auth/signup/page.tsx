import SignUpClientPage from "./SignUpClientPage"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign Up - Hotel Management",
  description: "Create your account for the hotel management system.",
  keywords: ["hotel management", "sign up", "register", "account"],
  openGraph: {
    title: "Sign Up - Hotel Management",
    description: "Create your account for the hotel management system.",
    url: "https://your-hotel-app.com/auth/signup",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sign Up - Hotel Management",
    description: "Create your account for the hotel management system.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/auth/signup",
  },
}

export default function SignUpPage() {
  return <SignUpClientPage />
}
