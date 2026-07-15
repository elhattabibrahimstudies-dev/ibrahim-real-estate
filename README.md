# IBRAHIM REAL ESTATE

Site de courtage immobilier de prestige au Maroc — **Next.js 15 (App Router), TypeScript, Tailwind, Supabase**.
Interface intégralement en français, du contenu éditorial jusqu’aux messages d’erreur.

> **Le site démarre sans aucune configuration.** Tant que les clés Supabase sont absentes, la couche
> de données sert le jeu de démonstration (`src/data/seed.ts`) : 12 biens, 4 conseillers, 4 programmes
> neufs, 6 témoignages. Dès que les clés sont renseignées, tout bascule sur la base — sans changer une
> ligne de code.

```bash
npm install
npm run dev        # http://localhost:3000
```

---

## Ce que contient le projet

### Pages publiques

| Route | Rôle |
| --- | --- |
| `/` | Accueil : héros vidéo, recherche, biens à la une, catégories, projets, chiffres, témoignages, FAQ |
| `/acheter` | Portefeuille à la vente (tri, pagination) |
| `/louer` | Portefeuille en location |
| `/recherche` | Recherche avancée : ville, type, budget (curseur), surface, chambres, prestations, tri, pagination |
| `/proprietes/[slug]` | Fiche de bien : galerie + plein écran + vidéo, prestations, carte, simulateur de crédit, prise de visite, formulaire, conseiller, WhatsApp, biens comparables |
| `/projets-neufs`, `/projets-neufs/[slug]` | Programmes neufs : avancement de commercialisation, perspectives, demande de plaquette |
| `/agents`, `/agents/[slug]` | Conseillers et leur portefeuille |
| `/a-propos` | La maison : manifeste, engagements, histoire, équipe |
| `/contact` | Formulaire, coordonnées, carte |
| `/selection` | Liste de souhaits + biens vus récemment (stockés dans le navigateur) |
| `/confidentialite`, `/conditions` | Mentions légales |
| `not-found`, `error` | 404 et écran d’erreur maison |

### Espace d’administration — `/admin`

- **Connexion** (`/admin/login`) — Supabase Auth ; en l’absence de clés, l’espace s’ouvre en démonstration.
- **Tableau de bord** — portefeuille, valeur, consultations, demandes non traitées, derniers biens et messages.
- **Biens** — tableau avec recherche, création, modification, suppression (dialogue de confirmation).
- **Formulaire de bien** — 30 champs validés par Zod, prestations, téléversement d’images vers Supabase Storage (ou ajout par URL), réordonnancement, image de couverture, mise à la une, exclusivité.
- **Messages** — demandes reçues, tri par statut (nouveau / lu / traité).
- **Analytique** — consultations par mois, portefeuille par ville, typologie, biens les plus consultés.
- **Utilisateurs** — comptes et rôles (admin / conseiller / client).
- **Paramètres** — état des services branchés (base, stockage, e-mail, URL canonique).

### API

| Route | Méthode | Rôle |
| --- | --- | --- |
| `/api/contact` | POST | Formulaire de contact — Zod, piège à robots, insertion en base, notification Resend (facultative) |
| `/api/appointments` | POST | Demande de visite |
| `/api/newsletter` | POST | Inscription à la lettre d’information |
| `/api/properties?ids=` | GET | Alimente la liste de souhaits et l’historique côté navigateur |

---

## Le parti pris de conception

Sotheby’s, Christie’s et Engel & Völkers ont un point commun : **ils laissent respirer**. Le projet
reprend ce principe.

- **Typographie** — Bodoni Moda pour le titrage (la haute typo de mode), Jost pour le texte
  (géométrique, sobre), IBM Plex Mono pour les données : prix, surfaces, références de mandat.
- **Palette** — noir d’encre `#0B0B0C`, blanc, et un or unique `#C8A64A`. Aucune couleur d’accent
  supplémentaire : l’or ne se partage pas.
- **Signatures** — un filet d’or qui se trace sous chaque intitulé de section à l’entrée dans le champ ;
  une carte de bien qui révèle un cadre intérieur doré et sa référence de mandat au survol.
- **Mode sombre** — géré par `next-themes`, sans clignotement au chargement.
- **Mouvement** — Framer Motion, discret, et intégralement neutralisé sous `prefers-reduced-motion`.

---

## Architecture

```
src/
├── app/
│   ├── (site)/            Pages publiques (en-tête, pied de page, WhatsApp flottant)
│   ├── admin/
│   │   ├── (dashboard)/   Espace d'administration (barre latérale)
│   │   ├── login/         Connexion, sans barre latérale
│   │   └── actions.ts     Server Actions : CRUD des biens, suivi des messages
│   ├── api/               Route Handlers
│   ├── layout.tsx         Polices, métadonnées, Open Graph, thème
│   ├── sitemap.ts robots.ts
│   ├── error.tsx loading.tsx not-found.tsx
│   └── globals.css        Variables de thème, classes maison (.gold-rule, .eyebrow, .price…)
├── components/
│   ├── ui/                Shadcn/UI (18 primitives)
│   ├── layout/            En-tête, pied de page, logo, navigation mobile, thème
│   ├── home/              Sections de la page d'accueil
│   ├── property/          Carte, galerie, carte Google, simulateur, visite, conseiller…
│   ├── search/            Filtres, tri, pagination
│   ├── forms/             Contact, connexion
│   ├── admin/             Barre latérale, tableaux, formulaire de bien, téléversement
│   └── shared/            Titrage de section, révélation au scroll, images, compteurs…
├── lib/
│   ├── data/              Couche d'accès (Supabase ↔ démonstration) — properties.ts, admin.ts
│   ├── supabase/          Clients navigateur, serveur, middleware
│   ├── validations.ts     Schémas Zod (contact, visite, connexion, bien, newsletter)
│   ├── constants.ts       Identité, villes, types, prestations, barème de crédit
│   ├── format.ts          Prix, surfaces, dates — au format fr-MA
│   └── utils.ts
├── hooks/                 Favoris, historique, debounce, media query, scroll
├── data/                  Jeux de démonstration (site + administration)
└── types/                 Domaine métier (miroir du schéma Supabase)

supabase/
├── schema.sql             Tables, énumérations, index, recherche plein texte, bucket de stockage
├── policies.sql           RLS par rôle (admin / conseiller / client)
└── seed.sql               Jeu de démonstration, généré depuis src/data/seed.ts
```

**La règle de la couche de données** : chaque fonction de `src/lib/data/` interroge Supabase si les
clés existent, sert le jeu de démonstration sinon. L’appelant ne voit jamais la différence — c’est ce
qui permet au site de tourner immédiatement, et de basculer en production sans réécriture.

---

## Fonctionnalités

- Recherche avancée : plein texte, ville, type, statut, budget (curseur), surface, chambres, salles d’eau, prestations
- Tri (récent, prix, surface, popularité) et pagination
- Liste de souhaits et historique de consultation — `localStorage`, synchronisés entre onglets, sans compte
- Simulateur de crédit (annuités constantes, apport et durée ajustables)
- Prise de rendez-vous de visite avec créneau
- WhatsApp pré-rempli (bouton flottant + par bien + par conseiller)
- Google Maps par iframe — **aucune clé d’API requise**
- Téléversement d’images vers Supabase Storage, réordonnancement, couverture
- SEO : métadonnées par page, Open Graph, Twitter Cards, JSON-LD (`RealEstateListing`, `RealEstateAgent`, `FAQPage`, `ApartmentComplex`), `sitemap.xml`, `robots.txt`
- Squelettes de chargement, révélations au scroll, notifications (Sonner), pages 404 et erreur
- Accessibilité : lien d’évitement, libellés, focus visible, `prefers-reduced-motion`

---

## Scripts

```bash
npm run dev      # développement
npm run build    # construction de production
npm run start    # serveur de production
npm run lint     # ESLint
npm run format   # Prettier
```

## Brancher Supabase

Voir **[INSTALLATION.md](./INSTALLATION.md)** — création du projet, exécution des trois fichiers SQL,
création du premier administrateur, stockage des photos, déploiement sur Vercel.

## Régénérer `supabase/seed.sql`

Le jeu de données SQL est produit depuis la source TypeScript, pour que la base et le mode
démonstration racontent la même histoire :

```bash
npx tsc src/data/seed.ts --outDir /tmp/seedjs --module esnext --target es2020 \
  --moduleResolution bundler --skipLibCheck
mv /tmp/seedjs/seed.js /tmp/seedjs/seed.mjs
node scripts/generate-seed-sql.mjs
```

## Sécurité — à lire avant la mise en ligne

- Sans clés Supabase, `/admin` est **ouvert** : c’est voulu, pour explorer l’interface en local.
  Dès que les clés existent, le middleware exige une session et redirige vers `/admin/login`.
- Les politiques RLS (`supabase/policies.sql`) sont la véritable barrière : un conseiller ne peut
  modifier que ses biens, seule l’administration supprime un compte, et les demandes reçues ne sont
  lisibles que par l’équipe.
- `SUPABASE_SERVICE_ROLE_KEY` ne doit jamais être préfixée `NEXT_PUBLIC_`.

## Photographies

Les visuels de démonstration proviennent d’Unsplash et sont appelés par URL. Le composant
`SmartImage` affiche un aplat de secours si une image ne répond pas — le site ne montre jamais de
cadre cassé. Remplacez-les par vos reportages : c’est là que se joue la différence entre un site de
prestige et un site qui prétend l’être.
