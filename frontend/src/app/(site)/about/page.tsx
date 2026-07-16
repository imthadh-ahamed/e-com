import type { Metadata } from "next";
import Image from "next/image";
import { Truck, ShieldCheck, Leaf, HeartHandshake } from "lucide-react";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.name}'s mission to make premium shopping simple, honest, and accessible.`,
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Quality You Can Trust",
    description: "Every product is vetted by our team before it earns a place in our catalogue.",
  },
  {
    icon: Truck,
    title: "Fast, Reliable Delivery",
    description: "Free shipping over $75 and delivery estimates you can count on.",
  },
  {
    icon: Leaf,
    title: "Responsible Sourcing",
    description: "We partner with brands that prioritize sustainable materials and ethical manufacturing.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description: "Our support team is here to make returns, exchanges, and questions painless.",
  },
];

const STATS = [
  { label: "Products Curated", value: "10,000+" },
  { label: "Happy Customers", value: "250,000+" },
  { label: "Countries Served", value: "30+" },
  { label: "Average Rating", value: "4.8/5" },
];

export default function AboutPage() {
  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "About Us" }]} />

      <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Premium shopping, made simple.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {SITE_CONFIG.name} started with a simple idea: shopping online should feel as good as
            the products you buy. We curate electronics, fashion, and home goods from brands we
            trust, and back every order with fast shipping and honest pricing.
          </p>
          <p className="mt-4 text-muted-foreground">
            Today, we serve hundreds of thousands of customers across the globe, but our
            commitment hasn&apos;t changed — thoughtful curation, transparent pricing, and support
            that treats you like a person, not a ticket number.
          </p>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-muted">
          <Image src="https://picsum.photos/seed/about-huebox/900/700" alt="Huebox team at work" fill className="object-cover" />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card p-8 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-2xl font-bold text-foreground sm:text-3xl">{stat.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <h2 className="mb-8 text-center text-2xl font-semibold text-foreground sm:text-3xl">
          What We Stand For
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <div key={value.title} className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                <value.icon className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
