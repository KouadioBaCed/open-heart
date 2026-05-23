"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative section overflow-hidden">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 text-center shadow-card md:px-12 md:py-20">
          {/* Image de fond */}
          <Image
            src="/images/soutien_finance_one.jpeg"
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-pink/80 via-ink/70 to-brand-blue/70" />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto max-w-2xl text-white"
          >
            <h2 className="font-heading text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              Votre générosité change le cours d&apos;une vie
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85 md:text-lg">
              Un don, du temps, une compétence : chaque geste compte. Rejoignez
              le mouvement Open Heart Green Vision et agissons ensemble.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href={siteConfig.donationUrl} variant="primary" size="lg">
                <Heart className="h-5 w-5" />
                Faire un don maintenant
              </ButtonLink>
              <ButtonLink href={siteConfig.joinUrl} variant="outline" size="lg">
                <Users className="h-5 w-5" />
                Devenir volontaire
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
