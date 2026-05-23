"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Users, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { CountUp } from "@/components/motion/count-up";
import { heroStats, trustBadges } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax léger : l'image bouge plus lentement que le contenu.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Image de fond avec parallax */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10 scale-110">
        <Image
          src="/images/dons_maman.jpeg"
          alt="Distribution de dons à une mère de famille par l'ONG"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Overlay dégradé élégant */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 -z-10 bg-hero-overlay"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />

      {/* Halos colorés flottants */}
      <div className="pointer-events-none absolute right-[8%] top-[18%] -z-10 h-40 w-40 animate-float rounded-full bg-brand-pink/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[22%] left-[6%] -z-10 h-52 w-52 animate-float rounded-full bg-brand-green/25 blur-3xl [animation-delay:1.5s]" />

      <motion.div style={{ y: contentY }} className="container pt-28 pb-16">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20"
          >
            <Sparkles className="h-4 w-4 text-brand-yellow" />
            ONG humanitaire & environnementale
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 font-heading text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Un cœur ouvert,
            <br />
            une{" "}
            <span className="relative whitespace-nowrap">
              <span className="text-brand-green">vision verte</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 9C50 4 150 3 297 7"
                  stroke="#5ED13F"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl"
          >
            Nous agissons chaque jour pour l&apos;éducation, la santé, l&apos;eau
            potable, les droits des femmes et la protection de notre planète.
            Ensemble, transformons l&apos;espoir en impact réel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href={siteConfig.donationUrl} variant="primary" size="lg">
              <Heart className="h-5 w-5" />
              Faire un don
            </ButtonLink>
            <ButtonLink href={siteConfig.joinUrl} variant="outline" size="lg">
              <Users className="h-5 w-5" />
              Nous rejoindre
            </ButtonLink>
          </motion.div>

          {/* Badges de confiance */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75"
          >
            {trustBadges.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-green" />
                {b}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Stats animées */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl glass-dark ring-1 ring-white/15 sm:grid-cols-4"
        >
          {heroStats.map((s) => (
            <div key={s.label} className="px-5 py-5 text-center">
              <div className="font-heading text-3xl font-bold text-white md:text-4xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs font-medium leading-tight text-white/70">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Indicateur de scroll */}
      <motion.a
        href="#a-propos"
        aria-label="Faire défiler vers la suite"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/70 md:block"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex h-11 w-7 items-start justify-center rounded-full border-2 border-white/40 p-1.5"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
