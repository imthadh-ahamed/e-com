"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { RatingStars } from "@/components/atoms/RatingStars";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { staggerContainer, staggerItem, viewportOnce } from "@/theme/motion";
import type { Testimonial } from "@/types";

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="container-page section-y">
      <SectionHeader title="What Our Customers Say" subtitle="Real feedback from real shoppers" />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {testimonials.map((testimonial) => (
          <motion.div
            key={testimonial.id}
            variants={staggerItem}
            className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6"
          >
            <Quote className="size-6 text-primary/40" />
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              {testimonial.comment}
            </p>
            <RatingStars rating={testimonial.rating} size={14} />
            <div className="flex items-center gap-3">
              <div className="relative size-10 overflow-hidden rounded-full bg-muted">
                <Image
                  src={testimonial.customerAvatarUrl}
                  alt={testimonial.customerName}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{testimonial.customerName}</p>
                <p className="text-xs text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
