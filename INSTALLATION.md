# Installation — IBRAHIM REAL ESTATE

Trois étapes. La première suffit pour voir le site tourner ; les deux autres le connectent à une vraie base.

---

## 1. Lancer le site (2 minutes, sans compte)

**Prérequis** : Node.js 18.17 ou plus récent, et npm.

```bash
npm install
npm run dev
```

Ouvrez <http://localhost:3000>.

Le site tourne sur le jeu de démonstration : 12 biens, 4 conseillers, 4 programmes neufs, 6 témoignages.
L’espace d’administration est accessible sur <http://localhost:3000/admin> — en mode démonstration, la
connexion n’est pas exigée et les écritures ne sont pas persistées (un bandeau le rappelle sur chaque écran).

**Vidéo d’ouverture** : déposez un fichier `tanger.mp4` dans `public/videos/`. En son absence, le héros
affiche l’image de secours — jamais d’écran noir. Voir `public/videos/README.md`.

---

## 2. Brancher Supabase

### 2.1 Créer le projet

1. Créez un projet sur <https://supabase.com> (région **Europe West** : la plus proche du Maroc).
2. Relevez, dans *Project Settings → API* :
   - `Project URL`
   - `anon public key`
   - `service_role key` (secrète)

### 2.2 Renseigner les variables

```bash
cp .env.example .env.local
```

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> `SUPABASE_SERVICE_ROLE_KEY` n’est jamais préfixée `NEXT_PUBLIC_` : elle ne doit pas atteindre le navigateur.

### 2.3 Exécuter les trois fichiers SQL

Dans le **SQL Editor** de Supabase, dans cet ordre :

| Ordre | Fichier | Ce qu’il fait |
| --- | --- | --- |
| 1 | `supabase/schema.sql` | Tables, énumérations, index, recherche plein texte française, compteur de vues, bucket de stockage `properties` |
| 2 | `supabase/policies.sql` | Sécurité au niveau des lignes (RLS) par rôle |
| 3 | `supabase/seed.sql` | Jeu de données de démonstration (facultatif, mais commode) |

Redémarrez `npm run dev` : la couche de données bascule seule sur Supabase. Le bandeau « mode
démonstration » disparaît de l’espace d’administration.

### 2.4 Créer le premier administrateur

1. *Authentication → Users → Add user* : e-mail + mot de passe (cochez « Auto Confirm User »).
2. Le déclencheur `on_auth_user_created` crée automatiquement la ligne dans `public.profiles`, avec le
   rôle `client` par défaut. Passez-la en administrateur :

```sql
update public.profiles
set role = 'admin', full_name = 'Ibrahim El Amrani'
where email = 'votre@email.ma';
```

3. Connectez-vous sur `/admin/login`.

### 2.5 Rattacher un conseiller à un compte

Pour qu’un conseiller ne gère que ses propres biens (politique RLS), reliez sa fiche à son profil :

```sql
update public.agents
set profile_id = (select id from public.profiles where email = 'salma@ibrahim-realestate.ma')
where slug = 'salma-bennani';
```

### 2.6 Stockage des photographies

Le bucket public `properties` est créé par `schema.sql`, et les politiques de téléversement par
`policies.sql` (réservées à l’équipe). Le téléversement fonctionne alors depuis
*Admin → Biens → Ajouter un bien → Photographies*.

Si vous préférez héberger vos images ailleurs, ajoutez le domaine dans `next.config.mjs` :

```js
images: {
  remotePatterns: [{ protocol: 'https', hostname: 'votre-cdn.com' }],
}
```

---

## 3. Déployer sur Vercel

1. Poussez le dépôt sur GitHub.
2. Sur <https://vercel.com> : *Add New → Project* → importez le dépôt. Next.js est détecté seul.
3. *Environment Variables* — reportez le contenu de `.env.local`, en remplaçant :

```dotenv
NEXT_PUBLIC_SITE_URL=https://ibrahim-realestate.ma
```

4. *Deploy*.
5. Dans Supabase, *Authentication → URL Configuration* : ajoutez votre domaine de production aux
   **Redirect URLs**, sans quoi la connexion à l’espace d’administration échouera en production.

**Domaine** : *Vercel → Settings → Domains*. Pour un `.ma`, créez un enregistrement `CNAME` vers
`cname.vercel-dns.com` chez votre registrar.

---

## 4. Notifications e-mail (facultatif)

Sans cette étape, les demandes sont **enregistrées en base** mais aucun e-mail n’est envoyé.

1. Créez un compte sur <https://resend.com> et validez votre domaine d’envoi.
2. Complétez `.env.local` :

```dotenv
RESEND_API_KEY=re_xxxxxxxx
RESEND_FROM_EMAIL="IBRAHIM REAL ESTATE <contact@ibrahim-realestate.ma>"
CONTACT_NOTIFICATION_EMAIL=contact@ibrahim-realestate.ma
```

L’état du branchement est visible en un coup d’œil sur *Admin → Paramètres*.

---

## Vérifications avant mise en ligne

- [ ] `npm run build` passe sans erreur
- [ ] `NEXT_PUBLIC_SITE_URL` pointe vers le domaine réel (sitemap, canoniques, Open Graph)
- [ ] Les trois fichiers SQL ont été exécutés, dans l’ordre
- [ ] Un compte `admin` existe et `/admin` redirige bien vers `/admin/login` en navigation privée
- [ ] Les numéros de téléphone et de WhatsApp sont les vôtres (`.env.local` ou `src/lib/constants.ts`)
- [ ] Les photographies de démonstration ont été remplacées par vos reportages
- [ ] `supabase/seed.sql` **n’a pas** été exécuté sur la base de production, ou ses données ont été purgées

---

## Dépannage

| Symptôme | Cause probable | Correctif |
| --- | --- | --- |
| Les données restent celles de la démonstration | Les clés Supabase ne sont pas lues | Redémarrez `npm run dev` : les variables sont lues au démarrage |
| `/admin` accessible sans mot de passe | Supabase non configuré | C’est le comportement attendu en mode démonstration ; il disparaît dès que les clés existent |
| Une image ne s’affiche pas | Domaine absent de `next.config.mjs` | Ajoutez-le dans `images.remotePatterns` |
| Échec du build sur les polices | Pas d’accès à `fonts.googleapis.com` | `next/font` télécharge les polices à la construction : autorisez le domaine ou basculez sur des polices locales |
| `permission denied for table properties` | RLS active, session absente | Vérifiez que vous êtes connecté et que votre profil porte le rôle `admin` ou `agent` |
