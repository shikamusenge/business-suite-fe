import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { GlassCard } from "@/components/ui/glass-card"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - Hotel Management",
  description: "Understand how your data is collected, used, and protected by the Hotel Management App.",
  keywords: ["privacy policy", "privacy", "data protection", "GDPR", "hotel app"],
  openGraph: {
    title: "Privacy Policy - Hotel Management",
    description: "Understand how your data is collected, used, and protected by the Hotel Management App.",
    url: "https://your-hotel-app.com/privacy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy - Hotel Management",
    description: "Understand how your data is collected, used, and protected by the Hotel Management App.",
  },
  alternates: {
    canonical: "https://your-hotel-app.com/privacy",
  },
}

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen p-4">
      <AnimatedBackground />
      <div className="container mx-auto py-8">
        <GlassCard className="p-8">
          <CardHeader>
            <CardTitle className="text-4xl font-bold mb-4">Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <p>
              Your privacy is important to us. This Privacy Policy explains how Hotel Management App ("we," "us," or
              "our") collects, uses, and discloses information about you when you use our web application and services
              (collectively, the "Service").
            </p>

            <h2>1. Information We Collect</h2>
            <p>We collect information about you in various ways when you use our Service:</p>
            <ul>
              <li>
                <strong>Personal Information:</strong> This includes information you provide directly, such as your
                name, email address, organization name, and payment information (if applicable).
              </li>
              <li>
                <strong>Usage Data:</strong> We automatically collect information about your interactions with the
                Service, such as IP address, browser type, operating system, referring URLs, pages viewed, and
                dates/times of access.
              </li>
              <li>
                <strong>Cookies and Tracking Technologies:</strong> We use cookies and similar tracking technologies to
                track activity on our Service and hold certain information.
              </li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect for various purposes, including to:</p>
            <ul>
              <li>Provide, operate, and maintain our Service.</li>
              <li>Improve, personalize, and expand our Service.</li>
              <li>Understand and analyze how you use our Service.</li>
              <li>Develop new products, services, features, and functionality.</li>
              <li>
                Communicate with you, either directly or through one of our partners, including for customer service, to
                provide you with updates and other information relating to the Service, and for marketing and
                promotional purposes.
              </li>
              <li>Process your transactions and manage your orders.</li>
              <li>Find and prevent fraud.</li>
            </ul>

            <h2>3. Sharing Your Information</h2>
            <p>We may share your information in the following situations:</p>
            <ul>
              <li>
                <strong>With Service Providers:</strong> We may share your personal information with third-party
                vendors, service providers, contractors, or agents who perform services for us or on our behalf and
                require access to such information to do that work.
              </li>
              <li>
                <strong>For Business Transfers:</strong> We may share or transfer your personal information in
                connection with, or during negotiations of, any merger, sale of company assets, financing, or
                acquisition of all or a portion of our business to another company.
              </li>
              <li>
                <strong>With Affiliates:</strong> We may share your information with our affiliates, in which case we
                will require those affiliates to honor this Privacy Policy.
              </li>
              <li>
                <strong>For Legal Reasons:</strong> We may disclose your information where required to do so by law or
                subpoena or if we reasonably believe that such action is necessary to comply with the law and the
                reasonable requests of law enforcement or to protect the security or integrity of our Service.
              </li>
            </ul>

            <h2>4. Data Security</h2>
            <p>
              We implement reasonable security measures designed to protect your information from unauthorized access,
              use, alteration, and disclosure. However, no internet transmission is ever entirely secure or error-free.
            </p>

            <h2>5. Your Data Protection Rights</h2>
            <p>Depending on your location, you may have the following rights regarding your personal data:</p>
            <ul>
              <li>The right to access, update or delete the information we have on you.</li>
              <li>The right of rectification.</li>
              <li>The right to object.</li>
              <li>The right of restriction.</li>
              <li>The right to data portability.</li>
              <li>The right to withdraw consent.</li>
            </ul>
            <p>To exercise any of these rights, please contact us.</p>

            <h2>6. Third-Party Links</h2>
            <p>
              Our Service may contain links to other websites that are not operated by us. If you click on a third-party
              link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy
              of every site you visit.
            </p>

            <h2>7. Children's Privacy</h2>
            <p>
              Our Service is not intended for use by children under the age of 13. We do not knowingly collect
              personally identifiable information from anyone under the age of 13.
            </p>

            <h2>8. Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
              Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
            </p>

            <h2>9. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at privacy@hotelapp.com.</p>
          </CardContent>
        </GlassCard>
      </div>
    </div>
  )
}
