import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import type { Brand } from "@/types";

export function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link
      href={ROUTES.brand(brand.slug)}
      className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center transition-shadow hover:shadow-md"
    >
      <div className="relative size-16 overflow-hidden rounded-full">
        <Image src={brand.logoUrl} alt={brand.name} fill sizes="64px" className="object-cover" />
      </div>
      <div>
        <p className="font-medium text-foreground group-hover:text-primary">{brand.name}</p>
        <p className="text-xs text-muted-foreground">{brand.productCount} products</p>
      </div>
    </Link>
  );
}
