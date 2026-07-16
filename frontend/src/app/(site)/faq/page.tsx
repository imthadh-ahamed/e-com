import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_CATEGORIES } from "@/features/shared/constants/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Find answers to common questions about orders, shipping, returns, and your account.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="mt-4 mb-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Frequently Asked Questions
        </h1>
        <p className="mb-10 text-muted-foreground">
          Can&apos;t find what you&apos;re looking for?{" "}
          <a href="/contact" className="text-primary hover:underline">
            Contact our support team
          </a>
          .
        </p>

        <div className="flex flex-col gap-10">
          {FAQ_CATEGORIES.map((category) => (
            <div key={category.category}>
              <h2 className="mb-3 text-lg font-semibold text-foreground">{category.category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {category.items.map((item, index) => (
                  <AccordionItem key={item.question} value={`${category.category}-${index}`}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
