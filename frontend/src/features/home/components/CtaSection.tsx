import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export function CtaSection() {
  return (
    <section className="container-page pb-4">
      <div className="relative overflow-hidden rounded-2xl bg-foreground px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent" />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight text-background sm:text-4xl">
            Ready to upgrade your everyday?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-background/70">
            Join thousands of shoppers who trust Huebox for premium products, fast shipping, and
            honest prices.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link href={ROUTES.products}>
              Start Shopping <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
