"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Eye, HeartHandshake, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { values, timeline } from "@/lib/data";

const valueIcons = [Target, Eye, HeartHandshake];

export function About() {
  return (
    <section id="a-propos" className="section bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="À propos"
          title={
            <>
              Une ONG <span className="text-gradient">au service de l&apos;humain</span>{" "}
              et de la planète
            </>
          }
          description="Depuis notre création, nous accompagnons les communautés les plus vulnérables avec une conviction : l'action humanitaire et la protection de l'environnement sont indissociables."
        />

        {/* Images + texte */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right" className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-card">
                  <Image
                    src="/images/eleves_village.jpeg"
                    alt="Élèves d'un village soutenus par l'ONG"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-2xl shadow-card">
                  <Image
                    src="/images/eau_potable.jpeg"
                    alt="Accès à l'eau potable au village"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-10">
                <div className="relative aspect-square overflow-hidden rounded-2xl shadow-card">
                  <Image
                    src="/images/enfant_maman.jpeg"
                    alt="Une mère et son enfant"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-card">
                  <Image
                    src="/images/lutte_polution_un.jpeg"
                    alt="Action environnementale contre la pollution"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            {/* Pastille flottante */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-6 py-4 text-center shadow-card ring-1 ring-black/5"
            >
              <div className="font-heading text-2xl font-bold text-brand-pink">
                + de 8 ans
              </div>
              <div className="text-xs font-medium text-slatey">
                au service des communautés
              </div>
            </motion.div>
          </Reveal>

          <Reveal direction="left">
            <p className="text-lg leading-relaxed text-slatey">
              <strong className="text-ink">Open Heart Green Vision</strong> est née
              de la volonté d&apos;un collectif de citoyens engagés face à la
              précarité, à l&apos;exclusion et à la dégradation de
              l&apos;environnement. Nous croyons en une solidarité qui restaure la
              dignité et en une écologie qui protège l&apos;avenir.
            </p>

            <div className="mt-8 space-y-5">
              {values.map((v, i) => {
                const Icon = valueIcons[i];
                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    className="flex gap-4 rounded-2xl bg-cloud p-5 transition-shadow hover:shadow-soft"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-ink">
                        {v.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slatey">
                        {v.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Timeline / storytelling */}
        <div className="mt-24">
          <Reveal>
            <h3 className="text-center font-heading text-2xl font-bold text-ink md:text-3xl">
              Notre parcours
            </h3>
          </Reveal>

          <div className="relative mt-12">
            {/* ligne horizontale (desktop) */}
            <div className="absolute left-0 top-7 hidden h-0.5 w-full bg-gradient-to-r from-brand-pink via-brand-blue to-brand-green md:block" />
            <div className="grid gap-8 md:grid-cols-4">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative"
                >
                  <div className="relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-card ring-4 ring-cloud">
                    <CheckCircle2 className="h-6 w-6 text-brand-green" />
                  </div>
                  <div className="font-heading text-2xl font-bold text-gradient">
                    {t.year}
                  </div>
                  <h4 className="mt-1 font-heading text-lg font-bold text-ink">
                    {t.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slatey">
                    {t.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
