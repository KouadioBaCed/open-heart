"use client";

import Image from "next/image";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Send,
  Heart,
} from "lucide-react";
import { navLinks, siteConfig, socialLinks } from "@/lib/site";
import { actions } from "@/lib/data";

const socialIcon = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
} as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/70">
      {/* halos colorés discrets */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-pink/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-brand-green/20 blur-3xl" />

      <div className="container relative">
        {/* Newsletter */}
        <div className="grid gap-8 border-b border-white/10 py-14 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="font-heading text-2xl font-bold text-white md:text-3xl">
              Restez informé de notre impact
            </h3>
            <p className="mt-2 max-w-md text-white/60">
              Recevez nos actualités, nos projets et nos histoires de terrain.
              Pas de spam, jamais.
            </p>
          </div>
          <form
            className="flex w-full flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="newsletter" className="sr-only">
              Adresse e-mail
            </label>
            <input
              id="newsletter"
              type="email"
              required
              placeholder="Votre adresse e-mail"
              className="h-13 w-full flex-1 rounded-full bg-white/10 px-5 py-3.5 text-white placeholder:text-white/40 outline-none ring-1 ring-white/15 transition focus:ring-2 focus:ring-brand-pink"
            />
            <button
              type="submit"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-brand-pink px-7 font-heading font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-glow"
            >
              <Send className="h-4 w-4" />
              S&apos;abonner
            </button>
          </form>
        </div>

        {/* Colonnes */}
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Image
              src="/logo/logo.webp"
              alt={siteConfig.name}
              width={1024}
              height={341}
              className="h-11 w-auto rounded-md bg-white/95 px-2 py-1.5"
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {siteConfig.tagline}
            </p>
            <div className="mt-5 flex gap-2.5">
              {socialLinks.map((s) => {
                const Icon = socialIcon[s.icon as keyof typeof socialIcon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-pink hover:text-white"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="transition-colors hover:text-brand-green"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Nos domaines
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {actions.slice(0, 6).map((a) => (
                <li key={a.title} className="transition-colors hover:text-brand-green">
                  {a.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-green" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 shrink-0 text-brand-green" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 shrink-0 text-brand-green" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bas de page */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-sm md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.
          </p>
          <p className="flex items-center gap-1.5 text-white/50">
            Conçu avec <Heart className="h-4 w-4 fill-brand-pink text-brand-pink" />{" "}
            pour un monde meilleur.
          </p>
        </div>
      </div>
    </footer>
  );
}
