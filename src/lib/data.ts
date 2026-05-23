/**
 * Données de contenu de la landing page.
 * Tout le contenu éditorial est centralisé ici pour faciliter la maintenance.
 */

import type { LucideIcon } from "lucide-react";
import {
  GraduationCap,
  HeartPulse,
  Leaf,
  Users,
  Sprout,
  Droplets,
  HandHeart,
  Palette,
} from "lucide-react";

/* --------------------------------- HERO ---------------------------------- */

export const heroStats = [
  { value: 12500, suffix: "+", label: "Bénéficiaires accompagnés" },
  { value: 87, suffix: "", label: "Projets menés sur le terrain" },
  { value: 340, suffix: "+", label: "Volontaires engagés" },
  { value: 14, suffix: "", label: "Régions touchées" },
] as const;

export const trustBadges = [
  "ONG à but non lucratif",
  "Transparence financière",
  "Action de terrain",
] as const;

/* -------------------------------- VALEURS --------------------------------- */

export const values = [
  {
    title: "Notre mission",
    body: "Améliorer durablement les conditions de vie des communautés vulnérables par l'éducation, la santé, l'eau potable et la protection de l'environnement.",
  },
  {
    title: "Notre vision",
    body: "Un monde où chaque personne, quels que soient son origine ou son genre, vit dignement dans un environnement sain et préservé.",
  },
  {
    title: "Nos valeurs",
    body: "Solidarité, intégrité, respect de la dignité humaine, transparence et engagement écologique guident chacune de nos actions.",
  },
] as const;

export const timeline = [
  {
    year: "2017",
    title: "Naissance de l'ONG",
    body: "Un collectif de bénévoles se mobilise pour porter assistance aux familles les plus démunies des zones rurales.",
  },
  {
    year: "2019",
    title: "Premiers forages d'eau",
    body: "Installation de points d'eau potable et sensibilisation à l'hygiène dans plusieurs villages reculés.",
  },
  {
    year: "2022",
    title: "Programmes éducatifs",
    body: "Scolarisation des enfants, soutien aux mères et lancement d'ateliers d'autonomisation des femmes.",
  },
  {
    year: "2025",
    title: "Vision verte",
    body: "Déploiement de projets de reforestation, d'agriculture durable et de lutte contre la pollution.",
  },
] as const;

/* ------------------------------ NOS ACTIONS ------------------------------- */

export type Action = {
  title: string;
  description: string;
  icon: LucideIcon;
  color: "pink" | "green" | "blue" | "yellow";
};

export const actions: Action[] = [
  {
    title: "Éducation",
    description:
      "Scolarisation, fournitures et soutien pédagogique pour offrir un avenir aux enfants des villages.",
    icon: GraduationCap,
    color: "blue",
  },
  {
    title: "Santé",
    description:
      "Soins, prévention et accompagnement des personnes malades, handicapées et des mères isolées.",
    icon: HeartPulse,
    color: "pink",
  },
  {
    title: "Eau potable",
    description:
      "Forages, points d'eau et sensibilisation à l'hygiène pour des communautés en bonne santé.",
    icon: Droplets,
    color: "blue",
  },
  {
    title: "Environnement",
    description:
      "Reforestation, lutte contre la pollution et protection des écosystèmes et des forêts.",
    icon: Leaf,
    color: "green",
  },
  {
    title: "Droits des femmes",
    description:
      "Autonomisation économique, formation et défense des droits des femmes et des jeunes filles.",
    icon: Users,
    color: "pink",
  },
  {
    title: "Agriculture durable",
    description:
      "Sécurité alimentaire, techniques agroécologiques et soutien aux petits producteurs locaux.",
    icon: Sprout,
    color: "green",
  },
  {
    title: "Aide communautaire",
    description:
      "Distributions, soutien financier et appui d'urgence aux familles en grande précarité.",
    icon: HandHeart,
    color: "yellow",
  },
  {
    title: "Art & culture",
    description:
      "Valorisation des cultures locales, cérémonies et expression artistique au service du lien social.",
    icon: Palette,
    color: "yellow",
  },
];

/* ------------------------------ STATISTIQUES ------------------------------ */

export const impactStats = [
  { value: 12500, suffix: "+", label: "Bénéficiaires aidés" },
  { value: 87, suffix: "", label: "Projets réalisés" },
  { value: 340, suffix: "+", label: "Volontaires mobilisés" },
  { value: 14, suffix: "", label: "Régions touchées" },
] as const;

/* -------------------------------- PROJETS --------------------------------- */

export type Project = {
  title: string;
  category: string;
  location: string;
  image: string;
  progress: number;
  excerpt: string;
};

export const projects: Project[] = [
  {
    title: "De l'eau potable pour tous",
    category: "Eau & Hygiène",
    location: "Région des Collines",
    image: "/images/eau_potable.jpeg",
    progress: 78,
    excerpt:
      "Construction de points d'eau et formation à l'hygiène pour éradiquer les maladies hydriques.",
  },
  {
    title: "L'école au cœur du village",
    category: "Éducation",
    location: "Zone rurale du Nord",
    image: "/images/eleves_village.jpeg",
    progress: 64,
    excerpt:
      "Scolarisation, kits scolaires et soutien aux enseignants pour des centaines d'élèves.",
  },
  {
    title: "Forêts vivantes",
    category: "Environnement",
    location: "Plateau d'Abomey",
    image: "/images/lutte_polution_un.jpeg",
    progress: 52,
    excerpt:
      "Reforestation et lutte contre la pollution pour protéger les écosystèmes locaux.",
  },
  {
    title: "Femmes debout",
    category: "Droits des femmes",
    location: "Communauté de Cotonou",
    image: "/images/nombreuses_femmes.jpeg",
    progress: 71,
    excerpt:
      "Ateliers d'autonomisation et microfinancement pour l'indépendance économique des femmes.",
  },
  {
    title: "Santé & inclusion",
    category: "Santé",
    location: "Sud Bénin",
    image: "/images/handicape_one.jpeg",
    progress: 45,
    excerpt:
      "Accompagnement médical et matériel pour les personnes en situation de handicap.",
  },
  {
    title: "Soutenir les familles",
    category: "Aide communautaire",
    location: "Plusieurs villages",
    image: "/images/soutien_finance_one.jpeg",
    progress: 88,
    excerpt:
      "Distributions et appui financier d'urgence aux foyers les plus vulnérables.",
  },
];

/* -------------------------------- GALERIE --------------------------------- */

export type GalleryItem = { src: string; alt: string };

export const gallery: GalleryItem[] = [
  { src: "/images/dons_maman.jpeg", alt: "Distribution de dons à une mère de famille" },
  { src: "/images/enfant_maman.jpeg", alt: "Une mère et son enfant accompagnés par l'ONG" },
  { src: "/images/bebe_dos.jpeg", alt: "Bébé porté au dos par sa maman" },
  { src: "/images/ceremonie.jpeg", alt: "Cérémonie culturelle au village" },
  { src: "/images/lutte_polution_deux.jpeg", alt: "Action de lutte contre la pollution" },
  { src: "/images/quotidien_maman.jpeg", alt: "Quotidien d'une mère au village" },
  { src: "/images/handicape_two.jpeg", alt: "Accompagnement d'une personne en situation de handicap" },
  { src: "/images/cabane_village.jpeg", alt: "Habitat précaire dans un village" },
  { src: "/images/lutte_polution_trois.jpeg", alt: "Ramassage et tri des déchets" },
  { src: "/images/travail_maman.jpeg", alt: "Une mère au travail pour subvenir à sa famille" },
  { src: "/images/condition_vie.jpeg", alt: "Conditions de vie difficiles en zone rurale" },
  { src: "/images/situation_difficile.jpeg", alt: "Famille en situation difficile" },
  { src: "/images/souffrance_femme.jpeg", alt: "Femme en situation de grande précarité" },
  { src: "/images/pauvrete_village.jpeg", alt: "Pauvreté au sein du village" },
  { src: "/images/domestiques_maman.jpeg", alt: "Travaux domestiques au quotidien" },
  { src: "/images/soutien_finance_two.jpeg", alt: "Soutien financier remis à une bénéficiaire" },
];

/* ------------------------------ TÉMOIGNAGES ------------------------------- */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Grâce au forage installé par l'ONG, mes enfants ne tombent plus malades à cause de l'eau. C'est une nouvelle vie pour tout le village.",
    name: "Adjoa K.",
    role: "Mère de famille, Région des Collines",
    avatar: "/images/quotidien_maman.jpeg",
  },
  {
    quote:
      "Je n'aurais jamais pensé pouvoir lancer mon activité. La formation et le microcrédit m'ont rendu ma dignité et mon autonomie.",
    name: "Fatou D.",
    role: "Bénéficiaire du programme Femmes debout",
    avatar: "/images/travail_maman.jpeg",
  },
  {
    quote:
      "Mon fils va enfin à l'école avec ses cahiers et son uniforme. Open Heart Green Vision a ouvert une porte vers l'avenir.",
    name: "Mariam S.",
    role: "Maman accompagnée, zone rurale du Nord",
    avatar: "/images/enfant_maman.jpeg",
  },
  {
    quote:
      "En tant que volontaire, j'ai vu de mes yeux l'impact concret de chaque don. Ici, rien ne se perd, tout sert les communautés.",
    name: "Kossi A.",
    role: "Volontaire de terrain",
    avatar: "/images/dons_maman.jpeg",
  },
];

/* ------------------------------- PARTENAIRES ------------------------------ */

export const partners = [
  "UNICEF",
  "PNUD",
  "Croix-Rouge",
  "UNESCO",
  "WWF",
  "OMS",
  "Union Européenne",
  "FAO",
] as const;
