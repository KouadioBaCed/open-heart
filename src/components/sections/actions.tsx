"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { actions, type Action } from "@/lib/data";
import { cn } from "@/lib/utils";

// Map des couleurs -> classes Tailwind statiques (nécessaire pour la purge JIT).
const colorMap: Record<
  Action["color"],
  { icon: string; ring: string; glow: string; text: string }
> = {
  pink: {
    icon: "bg-brand-pink/12 text-brand-pink",
    ring: "group-hover:ring-brand-pink/40",
    glow: "group-hover:bg-brand-pink",
    text: "group-hover:text-brand-pink",
  },
  green: {
    icon: "bg-brand-green/12 text-brand-green",
    ring: "group-hover:ring-brand-green/40",
    glow: "group-hover:bg-brand-green",
    text: "group-hover:text-brand-green",
  },
  blue: {
    icon: "bg-brand-blue/12 text-brand-blue",
    ring: "group-hover:ring-brand-blue/40",
    glow: "group-hover:bg-brand-blue",
    text: "group-hover:text-brand-blue",
  },
  yellow: {
    icon: "bg-brand-yellow/20 text-[#9aa30a]",
    ring: "group-hover:ring-brand-yellow/50",
    glow: "group-hover:bg-brand-yellow",
    text: "group-hover:text-[#9aa30a]",
  },
};

export function Actions() {
  return (
    <section id="nos-actions" className="section bg-cloud">
      <div className="container">
        <SectionHeading
          eyebrow="Nos actions"
          title={
            <>
              Des domaines d&apos;intervention{" "}
              <span className="text-gradient">complémentaires</span>
            </>
          }
          description="Nous intervenons là où les besoins sont les plus urgents, avec une approche globale et durable au service des populations et de la nature."
        />

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map((a) => {
            const c = colorMap[a.color];
            const Icon = a.icon;
            return (
              <StaggerItem key={a.title}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={cn(
                    "group relative h-full overflow-hidden rounded-2xl bg-white p-6 shadow-soft ring-1 ring-black/5 transition-shadow hover:shadow-card",
                    c.ring,
                  )}
                >
                  {/* halo coloré au survol */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20",
                      c.glow,
                    )}
                  />
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110",
                      c.icon,
                    )}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3
                    className={cn(
                      "mt-5 font-heading text-xl font-bold text-ink transition-colors",
                      c.text,
                    )}
                  >
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slatey">
                    {a.description}
                  </p>
                  <span
                    className={cn(
                      "mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slatey/0 transition-all duration-300 group-hover:text-ink",
                    )}
                  >
                    En savoir plus
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
