"use client";

import { Reveal } from "@/components/motion/reveal";
import { partners } from "@/lib/data";

export function Partners() {
  // On duplique la liste pour une boucle de défilement continue.
  const loop = [...partners, ...partners];

  return (
    <section className="border-y border-black/5 bg-white py-14">
      <div className="container">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-slatey">
            Ils nous font confiance &amp; nous soutiennent
          </p>
        </Reveal>
      </div>

      {/* Marquee */}
      <div className="group relative mt-9 overflow-hidden">
        {/* fondus latéraux */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />

        <div className="flex w-max animate-marquee items-center gap-14 pause-on-hover">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="select-none font-heading text-2xl font-bold text-ink/30 transition-all duration-300 hover:scale-105 hover:text-brand-pink md:text-3xl"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
