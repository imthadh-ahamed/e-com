"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { HERO_SLIDES } from "@/features/home/constants";
import { fadeInUp } from "@/theme/motion";

export function HeroSection() {
  const [autoplay] = useState(() => Autoplay({ delay: 6000, stopOnInteraction: true }));

  return (
    <section className="container-page pt-6 sm:pt-8">
      <Carousel
        opts={{ loop: true }}
        plugins={[autoplay]}
        className="group relative overflow-hidden rounded-2xl"
      >
        <CarouselContent>
          {HERO_SLIDES.map((slide) => (
            <CarouselItem key={slide.id}>
              <div className="relative flex min-h-[420px] items-center overflow-hidden rounded-2xl bg-foreground sm:min-h-[480px]">
                <Image
                  src={slide.imageUrl}
                  alt={slide.title}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={fadeInUp}
                  className="relative z-10 max-w-xl px-6 py-16 sm:px-12"
                >
                  <span className="mb-4 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
                    {slide.eyebrow}
                  </span>
                  <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-4 max-w-md text-base text-white/85 sm:text-lg">
                    {slide.description}
                  </p>
                  <Button asChild size="lg" className="mt-8">
                    <Link href={slide.ctaHref}>{slide.ctaLabel}</Link>
                  </Button>
                </motion.div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 hidden opacity-0 transition-opacity group-hover:opacity-100 sm:flex" />
        <CarouselNext className="right-4 hidden opacity-0 transition-opacity group-hover:opacity-100 sm:flex" />
      </Carousel>
    </section>
  );
}
