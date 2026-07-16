import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Read the terms and conditions governing your use of ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/terms" },
};

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing or using ${SITE_CONFIG.name} ("we", "us", "our"), you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree, please do not use our services.`,
  },
  {
    title: "2. Accounts",
    body: "You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. Notify us immediately of any unauthorized use.",
  },
  {
    title: "3. Orders & Payment",
    body: "All orders are subject to acceptance and availability. Prices are listed in USD and may change without notice. Payment must be received in full before an order is shipped, except where cash on delivery is offered.",
  },
  {
    title: "4. Shipping & Delivery",
    body: "Estimated delivery windows are provided at checkout and are not guaranteed. We are not liable for delays caused by carriers or events outside our control.",
  },
  {
    title: "5. Returns & Refunds",
    body: "Eligible items may be returned within 30 days of delivery in original condition. Refunds are issued to the original payment method once the return is received and inspected.",
  },
  {
    title: "6. Intellectual Property",
    body: "All content on this site, including text, graphics, logos, and product images, is the property of Huebox or its licensors and may not be used without written permission.",
  },
  {
    title: "7. Limitation of Liability",
    body: `${SITE_CONFIG.name} is not liable for any indirect, incidental, or consequential damages arising from your use of our services, to the fullest extent permitted by law.`,
  },
  {
    title: "8. Changes to These Terms",
    body: "We may update these Terms & Conditions from time to time. Continued use of the site after changes take effect constitutes acceptance of the revised terms.",
  },
  {
    title: "9. Contact Us",
    body: `Questions about these Terms & Conditions can be sent to ${SITE_CONFIG.supportEmail}.`,
  },
];

export default function TermsPage() {
  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="mt-4 mb-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Terms & Conditions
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
