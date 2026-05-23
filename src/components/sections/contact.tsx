"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Loader2,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig, socialLinks } from "@/lib/site";

const socialIcon = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
} as const;

const inputClass =
  "w-full rounded-xl border border-black/10 bg-cloud px-4 py-3.5 text-ink outline-none transition placeholder:text-slatey/50 focus:border-brand-pink focus:bg-white focus:ring-2 focus:ring-brand-pink/30";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // Simulation d'envoi (à brancher sur une API / service e-mail réel).
    setTimeout(() => setStatus("sent"), 1200);
  };

  return (
    <section id="contact" className="section bg-cloud">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Parlons de votre <span className="text-gradient">engagement</span>
            </>
          }
          description="Une question, un partenariat, une envie de vous impliquer ? Écrivez-nous, notre équipe vous répond rapidement."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Coordonnées + carte */}
          <Reveal direction="right" className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-black/5">
                <h3 className="font-heading text-lg font-bold text-ink">
                  Nos coordonnées
                </h3>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-pink/10 text-brand-pink">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span className="pt-2 text-slatey">{siteConfig.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                      <Mail className="h-5 w-5" />
                    </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="break-all pt-2 text-slatey transition hover:text-brand-pink"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                      <Phone className="h-5 w-5" />
                    </span>
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                      className="pt-2 text-slatey transition hover:text-brand-pink"
                    >
                      {siteConfig.phone}
                    </a>
                  </li>
                </ul>

                <div className="mt-6 flex gap-2.5">
                  {socialLinks.map((s) => {
                    const Icon = socialIcon[s.icon as keyof typeof socialIcon];
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cloud text-ink transition hover:bg-brand-pink hover:text-white"
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Carte Google Maps */}
              <div className="relative flex-1 overflow-hidden rounded-2xl shadow-soft ring-1 ring-black/5">
                <iframe
                  title="Localisation de l'ONG"
                  src="https://www.google.com/maps?q=Cotonou,Benin&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[240px] w-full grayscale-[0.2]"
                />
              </div>
            </div>
          </Reveal>

          {/* Formulaire */}
          <Reveal direction="left" className="lg:col-span-3">
            <div className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-black/5 md:p-8">
              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[360px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-ink">
                    Message envoyé, merci !
                  </h3>
                  <p className="mt-2 max-w-sm text-slatey">
                    Notre équipe vous recontactera dans les plus brefs délais.
                    Votre engagement compte énormément.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 font-heading font-semibold text-brand-pink hover:underline"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        Nom complet
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Votre nom"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        Adresse e-mail
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="vous@exemple.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      Sujet
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Don, bénévolat, partenariat…"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Comment souhaitez-vous nous aider ?"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-brand-pink py-4 font-heading font-semibold text-white shadow-glow transition hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto sm:px-9"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
