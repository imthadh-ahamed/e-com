"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/molecules/Breadcrumbs";
import { CountdownTimer } from "@/components/molecules/CountdownTimer";
import { staggerContainer, staggerItem } from "@/theme/motion";
import { ROUTES } from "@/constants/routes";
import { mockOffers } from "@/mock";

export function OffersView() {
  const copyCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    toast.success(`Code "${code}" copied to clipboard`);
  };

  return (
    <div className="container-page section-y">
      <Breadcrumbs items={[{ label: "Offers" }]} />
      <h1 className="mt-4 mb-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        Current Offers
      </h1>
      <p className="mb-8 text-muted-foreground">Save more with these limited-time promotions.</p>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {mockOffers.map((offer) => (
          <motion.div
            key={offer.id}
            variants={staggerItem}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
          >
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={offer.imageUrl}
                alt={offer.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <Badge className="absolute top-3 left-3 border-0 bg-destructive text-destructive-foreground">
                -{offer.discountPercent}%
              </Badge>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h3 className="font-semibold text-foreground">{offer.title}</h3>
              <p className="text-sm text-muted-foreground">{offer.description}</p>
              <CountdownTimer targetDate={offer.endsAt} className="mt-1" />
              <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                {offer.code && (
                  <button
                    onClick={() => copyCode(offer.code!)}
                    className="flex items-center gap-1.5 rounded-lg border border-dashed border-input px-3 py-1.5 text-sm font-medium text-foreground hover:border-primary"
                  >
                    {offer.code} <Copy className="size-3.5" />
                  </button>
                )}
                <Link
                  href={offer.categoryId ? `${ROUTES.products}?category=${offer.categoryId}` : ROUTES.products}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Shop now
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
