"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) =>
      setIndex((i) => (i + dir + testimonials.length) % testimonials.length),
    [],
  );

  // Défilement automatique.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [paused, go]);

  const t = testimonials[index];

  return (
    <section id="temoignages" className="section bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Témoignages"
          title={
            <>
              Leurs voix, <span className="text-gradient">notre raison d&apos;agir</span>
            </>
          }
          description="Bénéficiaires, mères de famille et volontaires racontent l'impact de notre action au quotidien."
        />

        <div
          className="relative mx-auto mt-14 max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-3xl bg-cloud p-8 shadow-soft ring-1 ring-black/5 md:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-brand-pink/10" />

            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45 }}
                className="relative"
              >
                <blockquote className="font-heading text-xl font-medium leading-relaxed text-ink md:text-2xl">
                  «&nbsp;{t.quote}&nbsp;»
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-brand-pink/30">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-ink">{t.name}</div>
                    <div className="text-sm text-slatey">{t.role}</div>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Contrôles */}
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Témoignage précédent"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-soft ring-1 ring-black/5 transition hover:bg-brand-pink hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Aller au témoignage ${i + 1}`}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    i === index
                      ? "w-8 bg-brand-pink"
                      : "w-2.5 bg-ink/15 hover:bg-ink/30",
                  )}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              aria-label="Témoignage suivant"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-soft ring-1 ring-black/5 transition hover:bg-brand-pink hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
