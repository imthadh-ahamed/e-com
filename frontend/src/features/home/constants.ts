export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    eyebrow: "New Season",
    title: "Elevate Everyday Living",
    description:
      "Discover curated electronics, fashion, and home essentials — engineered for performance, designed for life.",
    ctaLabel: "Shop New Arrivals",
    ctaHref: "/products?sort=newest",
    imageUrl: "https://picsum.photos/seed/hero-slide-1/1600/900",
  },
  {
    id: "slide-2",
    eyebrow: "Limited Time",
    title: "Flash Deals Up To 50% Off",
    description: "Our best prices of the season on top-rated electronics and accessories.",
    ctaLabel: "Shop Flash Deals",
    ctaHref: "/offers",
    imageUrl: "https://picsum.photos/seed/hero-slide-2/1600/900",
  },
  {
    id: "slide-3",
    eyebrow: "Huebox Exclusive",
    title: "Premium Brands, Honest Prices",
    description: "Shop trusted brands across every category with free shipping over $75.",
    ctaLabel: "Explore Brands",
    ctaHref: "/brands",
    imageUrl: "https://picsum.photos/seed/hero-slide-3/1600/900",
  },
];
