# Invitation digitale — Messe d'action de grâce de Pépé Élie Tohouèdé HOUESSOU

Site d'invitation catholique commémorative réalisé avec **React**, **Vite**, **Motion** et **Three.js** (avec repli CSS automatique et respect de `prefers-reduced-motion`).

---

## Médias intégrés

Tous les médias fournis dans le dossier racine ont été préparés dans `public/` sans modifier les originaux :

| Fichier source | Fichier généré / utilisé | Rôle |
| --- | --- | --- |
| `PHOTO A.jpeg` | `public/media/photo-a.jpg` | Premier portrait grand format (cadre doré lumineux) |
| `PHOTO B.jpeg` | `public/media/photo-b.jpg` | Second portrait (cadre floral doré) |
| `Meiitod - Adieu.mp4` | `public/media/meiitod-adieu.mp3` | Piste audio extraite en MP3 192 kbps (compatible tous navigateurs mobiles et desktop) |
| `PHOTO A.jpeg` | `public/og-image.jpg` | Aperçu de partage social HD `1200 × 630` JPEG, sans texte sur la photo |

---

## Lancement en local

```bash
npm install
npm run dev
```

Pour générer la version de production et la prévisualiser :

```bash
npm run build
npm run preview
```

Le dossier prêt à déployer est généré dans `dist/`.

---

## Déploiement et configuration du partage social

1. Déployez le dossier `dist/` (ou connectez ce dépôt à **Vercel**, **Netlify** ou **Cloudflare Pages** avec la commande `npm run build` et le répertoire de sortie `dist`).
2. **Avant le déploiement définitif**, ouvrez [`index.html`](./index.html) et remplacez toutes les occurrences de `https://VOTRE-DOMAINE.COM` par votre URL HTTPS publique définitive (par exemple `https://messe-elie-houessou.vercel.app`) dans :
   - `<link rel="canonical" ...>`
   - `og:url` et `og:image`
   - `twitter:url` et `twitter:image`
3. Après déploiement, testez l'aperçu de partage :
   - **WhatsApp** : envoyer le lien dans une discussion test.
   - **Facebook Sharing Debugger** : `https://developers.facebook.com/tools/debug/`
   - **OpenGraph / X Card Validator** pour vérifier l'image `1200 × 630` et le titre exact :
     `Messe d’action de grâces pour le départ pour l’eucharistie éternelle de Papa Élie Tohouèdé HOUESSOU`

*(Note : chaque plateforme — WhatsApp, Facebook, X, iMessage — décide de sa propre mise en page du titre sous l'image.)*

---

## Limites de lecture automatique audio

Les navigateurs modernes (notamment Safari iOS et Chrome mobile) bloquent la lecture audio automatique tant qu'il n'y a pas eu de geste utilisateur :

- Lorsque le visiteur clique sur **« Découvrir l’invitation »** sur l'écran d'accueil, ce clic constitue un geste utilisateur et la musique **Meiitod – Adieu** démarre immédiatement.
- Si l'invitation s'ouvre automatiquement (dès que les médias sont prêts ou au plus tard après 8 secondes) sans clic préalable et que le navigateur bloque la lecture automatique, un bouton explicite **« Écouter la musique »** s'affiche en haut de l'écran et dans le lecteur audio. La lecture n'est jamais forcée.
