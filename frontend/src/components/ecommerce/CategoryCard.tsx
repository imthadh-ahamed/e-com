import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import type { Category } from "@/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={ROUTES.category(category.slug)}
      className="group relative flex aspect-4/3 items-end overflow-hidden rounded-xl bg-muted"
    >
      <Image
        src={category.imageUrl}
        alt={category.name}
        fill
        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="relative flex w-full flex-col gap-0.5 p-4 text-white">
        <p className="font-semibold">{category.name}</p>
        <p className="text-xs text-white/80">{category.productCount} products</p>
      </div>
    </Link>
  );
}
