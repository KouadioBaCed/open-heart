"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { projects } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function Projects() {
  return (
    <section id="projets" className="section bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Projets récents"
          title={
            <>
              Des actions <span className="text-gradient">qui changent des vies</span>
            </>
          }
          description="Découvrez quelques-uns de nos projets en cours, du forage de puits à la scolarisation des enfants, en passant par la reforestation."
        />

        <StaggerGroup className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <StaggerItem key={p.title} className="h-full">
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-black/5 transition-shadow hover:shadow-card"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-pink backdrop-blur">
                    {p.category}
                  </span>
                  <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-medium text-white">
                    <MapPin className="h-4 w-4" />
                    {p.location}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slatey">
                    {p.excerpt}
                  </p>

                  {/* Progression */}
                  <div className="mt-5">
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                      <span className="text-slatey">Financement</span>
                      <span className="text-brand-pink">{p.progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-cloud">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${p.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                        className="h-full rounded-full bg-brand-gradient"
                      />
                    </div>
                  </div>

                  <a
                    href={siteConfig.donationUrl}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-brand-pink"
                  >
                    Voir les détails
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-12 text-center">
          <ButtonLink href={siteConfig.donationUrl} variant="dark" size="lg">
            Soutenir un projet
            <ArrowRight className="h-5 w-5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
