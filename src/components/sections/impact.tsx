"use client";

import { motion } from "framer-motion";
import { Users, FolderCheck, HandHeart, MapPin } from "lucide-react";
import { CountUp } from "@/components/motion/count-up";
import { impactStats } from "@/lib/data";

const icons = [Users, FolderCheck, HandHeart, MapPin];

export function Impact() {
  return (
    <section id="impact" className="relative overflow-hidden py-20 md:py-28">
      {/* Fond dégradé de marque */}
      <div className="absolute inset-0 -z-10 bg-brand-gradient" />
      <div className="absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,white_1.5px,transparent_0)] [background-size:28px_28px]" />
      {/* halos */}
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center text-white"
        >
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Notre impact en chiffres
          </h2>
          <p className="mt-3 text-white/85">
            Chaque don, chaque heure de bénévolat se traduit par des résultats
            concrets sur le terrain.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {impactStats.map((s, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl bg-white/15 p-6 text-center text-white ring-1 ring-white/25 backdrop-blur-md"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mt-4 font-heading text-4xl font-extrabold md:text-5xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-sm font-medium text-white/85">
                  {s.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
