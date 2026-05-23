"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";
import { Logo } from "./logo";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Verrouille le scroll de fond quand le menu mobile est ouvert.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-black/5 bg-white/80 py-2 shadow-soft backdrop-blur-xl"
          : "bg-transparent py-4",
      )}
    >
      <nav className="container flex items-center justify-between gap-4">
        <Logo priority className={cn(scrolled ? "" : "drop-shadow-sm")} />

        {/* Navigation desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  scrolled
                    ? "text-ink/80 hover:bg-cloud hover:text-brand-pink"
                    : "text-ink/80 hover:bg-white/60 hover:text-brand-pink",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href={siteConfig.donationUrl} variant="primary" size="sm">
            <Heart className="h-4 w-4" />
            Faire un don
          </ButtonLink>
        </div>

        {/* Bouton menu mobile */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-soft lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fermer le menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cloud text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-8 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3.5 text-lg font-semibold text-ink transition-colors hover:bg-cloud hover:text-brand-pink"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <ButtonLink
                  href={siteConfig.donationUrl}
                  variant="primary"
                  size="md"
                  onClick={() => setOpen(false)}
                >
                  <Heart className="h-4 w-4" />
                  Faire un don
                </ButtonLink>
                <ButtonLink
                  href={siteConfig.joinUrl}
                  variant="ghost"
                  size="md"
                  onClick={() => setOpen(false)}
                  className="border-2 border-cloud"
                >
                  Nous rejoindre
                </ButtonLink>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
