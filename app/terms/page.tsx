import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service - Hotel Management",
  description: "Read the terms and conditions for using the Hotel Management App.",
  keywords: ["terms of service", "terms", "conditions", "legal", "hotel app"],
  openGraph: {
    title: "Terms of Service - Hotel Management",
    description: "Read the terms and conditions for using the Hotel Management App.",
    url: "https://your-hotel-app.com/terms",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service - Hotel Management",
    description: "Read the terms and conditions for using the Hotel Management App.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/terms",
  },
}

export default function TermsPage() {
  return (
    <div className="relative min-h-screen p-4">
      <AnimatedBackground />
      <div className="container mx-auto py-8">
        <GlassCard className="p-8">
          <CardHeader>
            <CardTitle className="text-4xl font-bold mb-4">Terms of Service</CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <p>
              Welcome to the Hotel Management App. These Terms of Service ("Terms") govern your use of our web
              application and services. By accessing or using our services, you agree to be bound by these Terms.
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>
              By creating an account or using the Hotel Management App, you confirm that you have read, understood, and
              agree to be bound by these Terms, including any future modifications. If you do not agree to these Terms,
              you may not use our services.
            </p>

            <h2>2. Changes to Terms</h2>
            <p>
              We reserve the right to modify or replace these Terms at any time. If a revision is material, we will
              provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change
              will be determined at our sole discretion.
            </p>

            <h2>3. Your Account</h2>
            <ul>
              <li>You must be at least 18 years old to use our services.</li>
              <li>You are responsible for maintaining the confidentiality of your account and password.</li>
              <li>You agree to accept responsibility for all activities that occur under your account.</li>
              <li>
                You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your
                account.
              </li>
            </ul>

            <h2>4. Use of Service</h2>
            <p>
              The Hotel Management App is provided for your internal business use to manage hotel operations. You agree
              not to use the service for any unlawful purpose or in any way that could damage, disable, overburden, or
              impair the service.
            </p>

            <h2>5. Intellectual Property</h2>
            <p>
              All content, features, and functionality on the Hotel Management App (including but not limited to all
              information, software, text, displays, images, video, and audio, and the design, selection, and
              arrangement thereof) are owned by us, our licensors, or other providers of such material and are protected
              by copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
            </p>

            <h2>6. Termination</h2>
            <p>
              We may terminate or suspend your account and bar access to the service immediately, without prior notice
              or liability, under our sole discretion, for any reason whatsoever and without limitation, including but
              not limited to a breach of the Terms.
            </p>

            <h2>7. Disclaimer of Warranties</h2>
            <p>
              The service is provided on an "AS IS" and "AS AVAILABLE" basis. We make no warranties, expressed or
              implied, and hereby disclaim and negate all other warranties including, without limitation, implied
              warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of
              intellectual property or other violation of rights.
            </p>

            <h2>8. Limitation of Liability</h2>
            <p>
              In no event shall we, nor our directors, employees, partners, agents, suppliers, or affiliates, be liable
              for any indirect, incidental, special, consequential or punitive damages, including without limitation,
              loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use
              of or inability to access or use the service; (ii) any conduct or content of any third party on the
              service; (iii) any content obtained from the service; and (iv) unauthorized access, use or alteration of
              your transmissions or content, whether based on warranty, contract, tort (including negligence) or any
              other legal theory, whether or not we have been informed of the possibility of such damage, and even if a
              remedy set forth herein is found to have failed of its essential purpose.
            </p>

            <h2>9. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of [Your Country/State], without
              regard to its conflict of law provisions.
            </p>

            <h2>10. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at support@hotelapp.com.</p>
          </CardContent>
        </GlassCard>
      </div>
    </div>
  )
}
