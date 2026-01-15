# Guide de Déploiement - The School of Mathematics

## 🌐 Déploiement sur https://theschoolofmathematics.com/

### Option 1: Déploiement sur Vercel (Recommandé)

Vercel est la plateforme recommandée pour Next.js car elle offre une intégration native.

#### Étapes :

1. **Préparer le code**
   ```bash
   # S'assurer que tout est commité
   git add .
   git commit -m "Prepare for deployment"
   ```

2. **Créer un compte Vercel**
   - Aller sur https://vercel.com
   - Se connecter avec GitHub/GitLab/Bitbucket

3. **Importer le projet**
   - Cliquer sur "New Project"
   - Importer votre repository
   - Vercel détectera automatiquement Next.js

4. **Configurer les variables d'environnement**
   Dans les paramètres du projet Vercel, ajouter :
   ```
   NEXT_PUBLIC_SITE_URL=https://theschoolofmathematics.com
   WORDPRESS_API_URL=https://votre-backend-wordpress.com
   NEXT_PUBLIC_ADSENSE_CLIENT_ID=votre-client-id (si applicable)
   NEXT_PUBLIC_GA_ID=votre-ga-id (si applicable)
   ```

5. **Configurer le domaine personnalisé**
   - Aller dans Settings > Domains
   - Ajouter `theschoolofmathematics.com`
   - Suivre les instructions DNS

6. **Déployer**
   - Vercel déploiera automatiquement à chaque push
   - Ou cliquer sur "Deploy" manuellement

---

### Option 2: Déploiement sur Netlify

#### Étapes :

1. **Préparer le build**
   ```bash
   npm run build
   ```

2. **Créer un compte Netlify**
   - Aller sur https://netlify.com
   - Se connecter avec GitHub/GitLab/Bitbucket

3. **Déployer**
   - Glisser-déposer le dossier `.next` OU
   - Connecter votre repository Git

4. **Configuration Netlify**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Variables d'environnement: Ajouter les mêmes que Vercel

5. **Configurer le domaine**
   - Aller dans Domain settings
   - Ajouter `theschoolofmathematics.com`
   - Configurer DNS

---

### Option 3: Déploiement sur Serveur VPS/Dédié

#### Prérequis :
- Node.js 18+ installé
- PM2 pour la gestion des processus
- Nginx comme reverse proxy (recommandé)

#### Étapes :

1. **Sur votre serveur, cloner le repository**
   ```bash
   git clone votre-repo-url
   cd quizz
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Créer le fichier .env**
   ```bash
   cp .env.example .env
   nano .env
   ```
   Remplir avec vos valeurs de production

4. **Build de production**
   ```bash
   npm run build
   ```

5. **Démarrer avec PM2**
   ```bash
   npm install -g pm2
   pm2 start npm --name "theschoolofmathematics" -- start
   pm2 save
   pm2 startup
   ```

6. **Configurer Nginx**
   Créer `/etc/nginx/sites-available/theschoolofmathematics.com`:
   ```nginx
   server {
       listen 80;
       server_name theschoolofmathematics.com www.theschoolofmathematics.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```

7. **Activer le site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/theschoolofmathematics.com /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

8. **Configurer SSL avec Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d theschoolofmathematics.com -d www.theschoolofmathematics.com
   ```

---

## 🔧 Configuration DNS

Pour que `theschoolofmathematics.com` pointe vers votre site :

### Si vous utilisez Vercel/Netlify :
- Suivre les instructions DNS fournies par la plateforme
- Généralement :
  - Type A: Point vers l'IP fournie
  - Type CNAME: Point vers le domaine fourni (ex: cname.vercel-dns.com)

### Si vous utilisez un VPS :
- Type A: Point vers l'IP de votre serveur
- Type CNAME pour www: Point vers theschoolofmathematics.com

---

## ✅ Checklist Pré-Déploiement

- [ ] Mettre à jour `SITE_URL` dans `src/lib/constants.ts` ✅
- [ ] Mettre à jour `robots.txt` avec le bon domaine ✅
- [ ] Créer le fichier `.env` avec les bonnes variables
- [ ] Vérifier que `WORDPRESS_API_URL` pointe vers le bon backend
- [ ] Tester le build localement : `npm run build`
- [ ] Vérifier que toutes les pages se chargent correctement
- [ ] Tester les liens du footer (Privacy Policy, Terms of Service)
- [ ] Vérifier que les images se chargent correctement
- [ ] Tester la responsivité mobile
- [ ] Vérifier Google Analytics (si configuré)
- [ ] Vérifier Google AdSense (si configuré)

---

## 🚀 Commandes Utiles

```bash
# Build de production
npm run build

# Tester le build localement
npm run build
npm start

# Vérifier les erreurs
npm run lint

# Vérifier les types TypeScript
npx tsc --noEmit
```

---

## 📝 Variables d'Environnement Requises

| Variable | Description | Exemple |
|----------|-------------|---------|
| `NEXT_PUBLIC_SITE_URL` | URL du site en production | `https://theschoolofmathematics.com` |
| `WORDPRESS_API_URL` | URL de votre backend WordPress | `https://api.theschoolofmathematics.com` |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | ID client Google AdSense (optionnel) | `ca-pub-xxxxxxxxxxxxx` |
| `NEXT_PUBLIC_GA_ID` | ID Google Analytics (optionnel) | `G-XXXXXXXXXX` |

---

## 🔍 Vérifications Post-Déploiement

1. **Tester le site**
   - Visiter https://theschoolofmathematics.com
   - Vérifier que toutes les pages se chargent
   - Tester la navigation

2. **Vérifier les métadonnées**
   - Utiliser https://search.google.com/test/rich-results
   - Vérifier les Open Graph tags

3. **Vérifier le SEO**
   - Soumettre le sitemap à Google Search Console
   - Vérifier robots.txt

4. **Tester les performances**
   - Utiliser PageSpeed Insights
   - Vérifier le temps de chargement

5. **Vérifier la sécurité**
   - Tester HTTPS
   - Vérifier les headers de sécurité

---

## 🆘 Dépannage

### Le site ne se charge pas
- Vérifier les variables d'environnement
- Vérifier les logs : `pm2 logs` (si VPS)
- Vérifier la configuration DNS

### Les images ne se chargent pas
- Vérifier que `WORDPRESS_API_URL` est correct
- Vérifier la configuration dans `next.config.js`

### Erreurs 404
- Vérifier que le build s'est bien passé
- Vérifier les routes dans `next.config.js`

---

## 📞 Support

Pour toute question sur le déploiement, vérifier :
- Documentation Next.js: https://nextjs.org/docs/deployment
- Documentation Vercel: https://vercel.com/docs
- Documentation Netlify: https://docs.netlify.com





