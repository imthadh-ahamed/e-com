import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Learn how ${SITE_CONFIG.name} collects, uses, and protects your personal information.`,
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "We collect information you provide directly (such as your name, email, shipping address, and payment details) as well as information collected automatically, such as device data and browsing behavior on our site.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information to process orders, provide customer support, personalize your shopping experience, send marketing communications (with your consent), and improve our services.",
  },
  {
    title: "3. Sharing Your Information",
    body: "We share information with trusted third parties who help us operate our business, such as payment processors and shipping carriers. We do not sell your personal information to third parties.",
  },
  {
    title: "4. Cookies & Tracking",
    body: "We use cookies and similar technologies to remember your preferences, keep you signed in, and understand how you use our site. You can control cookies through your browser settings.",
  },
  {
    title: "5. Data Security",
    body: "We use industry-standard encryption and security practices to protect your personal information. However, no method of transmission over the internet is completely secure.",
  },
  {
    title: "6. Your Rights",
    body: "Depending on your location, you may have the right to access, correct, delete, or export your personal information. Contact us to exercise these rights.",
  },
  {
    title: "7. Data Retention",
    body: "We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.",
  },
  {
    title: "8. Changes to This Policy",
    body: "We may update this Privacy Policy periodically. We will notify you of material changes by posting the updated policy on this page with a new effective date.",
  },
  {
    title: "9. Contact Us",
    body: `If you have questions about this Privacy Policy, please contact us at ${SITE_CONFIG.supportEmail}.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="mt-4 mb-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Privacy Policy
        </h1>
        <p className="mb-10 text-sm text-muted-foreground">Last updated: January 1, 2026</p>

        <div className="flex flex-col gap-8">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="mb-2 text-lg font-semibold text-foreground">{section.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
