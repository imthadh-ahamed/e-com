import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { ContactForm } from "@/features/shared/components/ContactForm";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Huebox support team for questions about orders, returns, or partnerships.",
  alternates: { canonical: "/contact" },
};

const CONTACT_DETAILS = [
  { icon: Mail, label: "Email", value: SITE_CONFIG.supportEmail },
  { icon: Phone, label: "Phone", value: "+1 (555) 010-2030" },
  { icon: MapPin, label: "Address", value: "500 Market Street, San Francisco, CA 94105" },
  { icon: Clock, label: "Support Hours", value: "Mon-Fri, 9am-6pm PT" },
];

export default function ContactPage() {
  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <h1 className="mt-4 mb-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Get in Touch
      </h1>
      <p className="mb-10 max-w-xl text-muted-foreground">
        Have a question about an order, a product, or a partnership opportunity? Send us a message
        and we&apos;ll respond within one business day.
      </p>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <ContactForm />
        </div>

        <div className="flex flex-col gap-4">
          {CONTACT_DETAILS.map((detail) => (
            <div key={detail.label} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
              <detail.icon className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">{detail.label}</p>
                <p className="text-sm text-muted-foreground">{detail.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
