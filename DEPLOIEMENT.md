# Déploiement du Portfolio Hardi

Chaîne de déploiement (DevOps) :

```
Votre PC (VS Code)  →  GitHub (code + CI)  →  Cloudflare Pages (hébergement HTTPS)
     git push            tests automatiques        mise en ligne automatique
```

## 1. Outils et comptes
- Git : https://git-scm.com (options par défaut)
- Compte GitHub et compte Cloudflare, **avec double authentification (2FA) activée**

## 2. Tester en local
```powershell
pnpm install
pnpm build
pnpm preview
```

## 3. Publier sur GitHub
```powershell
git config --global user.name "KALOU Nick Hardi Hervé"
git config --global user.email "hervehardi@gmail.com"
git init -b main
git add .
git commit -m "Première version du portfolio"
git remote add origin https://github.com/<votre-compte>/portfolio-hardi.git
git push -u origin main
```
Vérifier l'onglet **Actions** : le contrôle « CI » doit être vert.

## 4. Héberger sur Cloudflare Pages
Workers & Pages → Créer → Pages → Connecter à Git → choisir le dépôt, puis :

| Réglage             | Valeur       |
| ------------------- | ------------ |
| Branche production  | `main`       |
| Commande de build   | `pnpm build` |
| Dossier de sortie   | `dist`       |
| Variable            | `NODE_VERSION` = `20` |

## 5. Contrôles de sécurité
- https://securityheaders.com
- https://developer.mozilla.org/fr/observatory
- https://www.ssllabs.com/ssltest/

## 6. Protéger GitHub
- Settings → Branches : protéger `main`, exiger le contrôle « CI »
- Settings → Code security : activer Dependabot alerts, security updates et secret scanning

## 7. Modifier le site ensuite
```powershell
git checkout -b ma-modification
git add .
git commit -m "Description de la modification"
git push -u origin ma-modification
```
Ouvrir une Pull Request sur GitHub → CI vert + aperçu Cloudflare → Merge → mise en ligne.

En cas de problème : Cloudflare → Deployments → « Rollback » vers la version précédente.

## Fichiers de sécurité du projet
| Fichier | Rôle |
| --- | --- |
| `public/_headers` | En-têtes HTTP de sécurité (CSP, HSTS, anti-clickjacking...) |
| `public/_redirects` | Toutes les URL servent l'application (pas d'erreur 404 au rafraîchissement) |
| `public/.well-known/security.txt` | Contact pour signaler une faille (à renouveler avant l'expiration) |
| `.github/workflows/ci.yml` | Installation, audit de sécurité et build à chaque modification |
| `.github/dependabot.yml` | Mises à jour de sécurité automatiques |
| `.gitignore` | Empêche de publier `node_modules`, `dist` et les fichiers `.env` |
