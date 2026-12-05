# Portfolio Hardi

Portfolio de **KALOU Nick Hardi Hervé**, ingénieur systèmes, réseaux et sécurité.

## Lancer le site

Placez le dossier dans un chemin simple, sans emojis ni accents (par exemple `C:\Projets\Portfolio Hardi`), puis :

```bash
pnpm install
pnpm dev
```

Ouvrez ensuite l'adresse affichée (en général http://localhost:5173).

## Autres commandes

| Commande         | Rôle                                                        |
| ---------------- | ----------------------------------------------------------- |
| `pnpm build`     | Génère la version en ligne dans le dossier `dist/`          |
| `pnpm preview`   | Affiche la version générée avant mise en ligne              |
| `pnpm dark-css`  | Régénère les couleurs du mode sombre après ajout de couleurs |

## Où modifier quoi

- Coordonnées et liens (email, téléphone, LinkedIn, GitHub) : `src/app/site.ts`
- Expériences et projets : `src/app/components/Experience.tsx`
- Parcours et présentation : `src/app/pages/AboutPage.tsx`
- Photo de profil : `src/imports/profil.webp` et `src/imports/profil-avatar.webp`

Projet initialement exporté depuis Figma Make.

## Mise en ligne

Voir [DEPLOIEMENT.md](./DEPLOIEMENT.md).
