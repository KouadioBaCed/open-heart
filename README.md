# Open Heart Green Vision — Site vitrine

Landing page premium pour l'ONG **Open Heart Green Vision** (action humanitaire,
éducation, santé, eau potable, droits des femmes et des enfants, environnement et
développement durable).

## Stack technique

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **TailwindCSS 3.4** (design system maison, équivalent shadcn)
- **Framer Motion** (animations, parallax, scroll reveal, sliders)
- **Lucide Icons**
- SEO optimisé (metadata, OpenGraph, Twitter, sitemap, robots)
- Accessibilité AA (skip link, focus visible, ARIA, `prefers-reduced-motion`)
- Mobile-first, responsive, images optimisées (`next/image`)

## Démarrer

```bash
npm install      # déjà fait
npm run dev      # serveur de dev  -> http://localhost:3000
npm run build    # build de production
npm run start    # serveur de production
```

> Si le port 3000 est occupé : `npx next dev -p 3100`.

## Charte graphique

| Rôle      | Couleur    | Hex       |
| --------- | ---------- | --------- |
| Rose      | brand.pink | `#F2188D` |
| Vert      | brand.green| `#5ED13F` |
| Bleu      | brand.blue | `#2567D8` |
| Jaune     | brand.yellow| `#D8E214`|
| Texte     | slatey     | `#4B5563` |
| Noir doux | ink        | `#1F2937` |
| Gris clair| cloud      | `#F5F7F8` |

Typographies : **Poppins** (titres) + **Nunito Sans** (corps) via `next/font`.

## Structure

```
public/
  logo/logo.webp           # logo officiel
  images/                  # photos de terrain
src/
  app/
    layout.tsx             # polices, SEO global, metadata/OpenGraph
    page.tsx               # assemblage des sections
    globals.css            # base Tailwind + utilitaires (glass, gradients…)
    loading.tsx            # écran de chargement animé
    sitemap.ts / robots.ts
  components/
    layout/                # navbar (sticky + blur), footer, logo, scroll-to-top
    sections/              # hero, about, actions, impact, projects,
                           # gallery, testimonials, partners, cta-band, contact
    ui/                    # button, button-link, section-heading (design system)
    motion/                # reveal, stagger, count-up
  lib/
    site.ts                # config (nav, contact, réseaux)
    data.ts                # contenu éditorial (actions, projets, témoignages…)
    utils.ts               # helper cn()
```

## Sections de la page

1. **Hero** — image plein écran, overlay dégradé, parallax, titre émotionnel,
   CTA (don / rejoindre), stats animées (count-up), badges de confiance.
2. **À propos** — mission / vision / valeurs + timeline du parcours.
3. **Nos actions** — 8 cartes thématiques avec hover premium.
4. **Impact** — statistiques count-up sur fond dégradé de marque.
5. **Projets récents** — cartes image, catégorie, localisation, barre de progression.
6. **Galerie média** — masonry + lightbox (navigation clavier).
7. **Témoignages** — slider auto avec avatars.
8. **Partenaires** — marquee horizontal en boucle.
9. **CTA** — bandeau de conversion don / bénévolat.
10. **Contact** — formulaire (état d'envoi), carte Google Maps, réseaux sociaux.
11. **Footer** — newsletter, navigation, domaines, coordonnées.

## À personnaliser

- **Contact / réseaux** : `src/lib/site.ts` (email, téléphone, adresse, liens sociaux).
- **Contenu** : `src/lib/data.ts` (projets, témoignages, statistiques…).
- **Formulaire de contact** : `src/components/sections/contact.tsx` — l'envoi est
  actuellement simulé ; à brancher sur une API ou un service e-mail (Resend, etc.).
- **Don** : `siteConfig.donationUrl` pointe vers `#contact` ; remplacer par l'URL
  réelle de la plateforme de paiement.
- **Carte** : l'iframe Google Maps pointe sur Cotonou — ajuster la requête `q=`.
- **Partenaires** : `partners` dans `data.ts` (texte) ; remplacer par de vrais logos
  si disponibles.
