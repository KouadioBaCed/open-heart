/**
 * Configuration globale du site Open Heart Green Vision.
 * Centralise les informations de contact, la navigation et les réseaux.
 */

export const siteConfig = {
  name: "Open Heart Green Vision",
  shortName: "OHGV",
  tagline: "Un cœur ouvert, une vision verte pour un monde plus juste.",
  description:
    "Open Heart Green Vision est une ONG internationale qui agit pour l'éducation, la santé, l'accès à l'eau potable, les droits des femmes et des enfants, la sécurité alimentaire et la protection de l'environnement.",
  url: "https://openheartgreenvision.org",
  email: "atokounafamily@gmail.com",
  phone: "+229 01 00 00 00 00",
  address: "Cotonou, Bénin — Afrique de l'Ouest",
  donationUrl: "#contact",
  joinUrl: "#contact",
} as const;

export const navLinks = [
  { label: "À propos", href: "#a-propos" },
  { label: "Nos actions", href: "#nos-actions" },
  { label: "Impact", href: "#impact" },
  { label: "Projets", href: "#projets" },
  { label: "Galerie", href: "#galerie" },
  { label: "Témoignages", href: "#temoignages" },
  { label: "Contact", href: "#contact" },
] as const;

export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
] as const;
