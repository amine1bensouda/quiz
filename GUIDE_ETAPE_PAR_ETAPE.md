# 📝 Guide Étape par Étape - Configuration WordPress

Votre WordPress est installé sur **http://localhost/quiz-wordpress**

## 🎯 Objectif

Configurer WordPress pour qu'il communique avec Next.js et afficher vos quiz.

---

## ÉTAPE 1 : Accéder à WordPress (2 minutes)

1. Ouvrez votre navigateur
2. Allez sur : **http://localhost/quiz-wordpress/wp-admin**
3. Connectez-vous avec vos identifiants WordPress

✅ **Vérification** : Vous voyez le tableau de bord WordPress

---

## ÉTAPE 2 : Installer Custom Post Type UI (2 minutes)

1. Dans le menu de gauche → **Extensions** → **Ajouter**
2. Dans la barre de recherche, tapez : **"Custom Post Type UI"**
3. Cliquez sur **Installer maintenant** (premier résultat)
4. Cliquez sur **Activer**

✅ **Vérification** : Le plugin apparaît dans la liste des extensions activées

---

## ÉTAPE 3 : Installer ACF to REST API (2 minutes)

1. **Extensions** → **Ajouter**
2. Rechercher : **"ACF to REST API"**
3. **Installer** → **Activer**

✅ **Vérification** : Plugin activé

---

## ÉTAPE 4 : Installer Advanced Custom Fields Pro (5 minutes)

### Option A : Acheter ACF Pro (Recommandé)

1. Aller sur : https://www.advancedcustomfields.com/pro/
2. Cliquer **"Buy ACF Pro"**
3. Choisir **"1 Site License"** ($49/an)
4. Créer un compte et payer
5. Télécharger le fichier .zip

### Installation dans WordPress

1. **Extensions** → **Ajouter** → **Téléverser une extension**
2. Cliquer **"Choisir un fichier"**
3. Sélectionner le fichier .zip téléchargé
4. Cliquer **"Installer maintenant"**
5. Cliquer **"Activer l'extension"**

✅ **Vérification** : "ACF" apparaît dans le menu de gauche

---

## ÉTAPE 5 : Créer les Custom Post Types (5 minutes)

1. Dans le menu → **CPT UI** → **Add/Edit Post Types**

### Créer "Quiz"

2. Dans la section **"Add New Post Type"** :

   - **Post Type Slug** : `quiz`
   - **Plural Label** : `Quiz`
   - **Singular Label** : `Quiz`

3. Dans **"Settings"** :
   - ✅ Cocher **"Public"**
   - ✅ Cocher **"Show in REST API"**
   - ✅ Cocher **"Title"**, **"Editor"**, **"Featured Image"**, **"Excerpt"**

4. Cliquer **"Add Post Type"**

### Créer "Question"

5. Dans **"Add New Post Type"** :

   - **Post Type Slug** : `question`
   - **Plural Label** : `Questions`
   - **Singular Label** : `Question`

6. Dans **"Settings"** :
   - ✅ Cocher **"Show in REST API"**
   - ✅ Cocher **"Title"**, **"Editor"**

7. Cliquer **"Add Post Type"**

✅ **Vérification** : "Quiz" et "Questions" apparaissent dans le menu de gauche

---

## ÉTAPE 6 : Configurer Advanced Custom Fields (10 minutes)

1. **ACF** → **Field Groups** → **Add New**

2. **Nom du groupe** : `Quiz Details`

3. **Location Rules** (en haut) :
   - Cliquer **"Add rule group"**
   - Sélectionner : **Post Type** → **is equal to** → **Quiz**

4. **Ajouter les champs** (cliquer "Add Field" pour chaque) :

### Champ 1 : Durée estimée
- **Field Label** : `Durée estimée`
- **Field Name** : `duree_estimee` (en minuscules, tirets)
- **Field Type** : `Number`
- **Default Value** : `10`
- **Required** : ✅ Oui

### Champ 2 : Niveau de difficulté
- **Field Label** : `Niveau de difficulté`
- **Field Name** : `niveau_difficulte`
- **Field Type** : `Select`
- **Choices** :
  ```
  Facile : Facile
  Moyen : Moyen
  Difficile : Difficile
  Expert : Expert
  ```
- **Default Value** : `Moyen`

### Champ 3 : Catégorie
- **Field Label** : `Catégorie`
- **Field Name** : `categorie`
- **Field Type** : `Text`

### Champ 4 : Nombre de questions
- **Field Label** : `Nombre de questions`
- **Field Name** : `nombre_questions`
- **Field Type** : `Number`

### Champ 5 : Score minimum
- **Field Label** : `Score minimum`
- **Field Name** : `score_minimum`
- **Field Type** : `Number`
- **Default Value** : `70`

### Champ 6 : Ordre des questions
- **Field Label** : `Ordre des questions`
- **Field Name** : `ordre_questions`
- **Field Type** : `Select`
- **Choices** :
  ```
  Fixe : Fixe
  Aleatoire : Aleatoire
  ```

### Champ 7 : Questions (Repeater) - IMPORTANT

- **Field Label** : `Questions`
- **Field Name** : `questions`
- **Field Type** : `Repeater` (nécessite ACF Pro)

**Sous-champs du Repeater** (cliquer "Add Sub Field") :

**a) Texte de la question**
- Label : `Texte de la question`
- Name : `texte_question`
- Type : `Textarea`

**b) Type de question**
- Label : `Type de question`
- Name : `type_question`
- Type : `Select`
- Choices :
  ```
  QCM : QCM
  VraiFaux : Vrai/Faux
  TexteLibre : Texte libre
  ```

**c) Explication**
- Label : `Explication`
- Name : `explication`
- Type : `Textarea`

**d) Réponses (Repeater)** - Ajouter un autre Repeater dans le Repeater
- Label : `Réponses`
- Name : `reponses`
- Type : `Repeater`

**Sous-champs du Repeater "Réponses"** :

- `texte` (Text) - Label : "Texte de la réponse"
- `correcte` (True/False) - Label : "Réponse correcte"
- `explication` (Textarea) - Label : "Explication" (optionnel)

5. **Settings** (en bas de la page) :
   - ✅ **Cocher** : "Show in REST API"

6. Cliquer **"Publish"** (Publier)

✅ **Vérification** : Le groupe de champs est créé

---

## ÉTAPE 7 : Configurer CORS (3 minutes)

1. **Apparence** → **Éditeur de thème**

2. ⚠️ **Attention** : Si vous voyez un avertissement, cliquer **"J'ai compris"**

3. Dans la liste à droite, cliquer sur **"functions.php"**

4. **Faire défiler jusqu'en bas** du fichier

5. **Ajouter ce code** (copier-coller) :

```php
// Autoriser CORS pour Next.js
add_action('rest_api_init', function() {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function($value) {
        header('Access-Control-Allow-Origin: http://localhost:3000');
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Headers: Content-Type, Authorization');
        return $value;
    });
}, 15);
```

6. Cliquer **"Mettre à jour le fichier"**

✅ **Vérification** : Message "Fichier modifié avec succès"

---

## ÉTAPE 8 : Tester l'API (1 minute)

1. Ouvrez un nouvel onglet dans votre navigateur
2. Allez sur : **http://localhost/quiz-wordpress/wp-json/wp/v2/quiz**
3. Vous devriez voir : `[]` (tableau vide, c'est normal)

✅ **Vérification** : L'API répond (pas d'erreur 404)

---

## ÉTAPE 9 : Créer un Quiz de Test (10 minutes)

1. **Quiz** → **Ajouter**

2. **Remplir** :
   - **Titre** : "Quiz Test - Histoire de France"
   - **Description** (dans l'éditeur) : "Testez vos connaissances sur l'histoire de France"
   - **Image à la une** : Cliquer "Définir l'image à la une" (optionnel)

3. **Remplir les champs ACF** (en dessous de l'éditeur) :

   - **Durée estimée** : `10`
   - **Niveau de difficulté** : `Moyen`
   - **Catégorie** : `Histoire`
   - **Nombre de questions** : `3`
   - **Score minimum** : `70`
   - **Ordre des questions** : `Fixe`

4. **Ajouter des questions** (section "Questions") :

   Cliquer **"Add Row"** pour chaque question :

   **Question 1** :
   - Texte de la question : "Quelle est la capitale de la France ?"
   - Type de question : `QCM`
   - Explication : "Paris est la capitale et plus grande ville de France."
   
   **Réponses** (cliquer "Add Row" dans Réponses) :
   - Réponse 1 : Texte = "Paris", Correcte = ✅ Oui
   - Réponse 2 : Texte = "Lyon", Correcte = ❌ Non
   - Réponse 3 : Texte = "Marseille", Correcte = ❌ Non
   - Réponse 4 : Texte = "Bordeaux", Correcte = ❌ Non

   **Question 2** :
   - Texte : "En quelle année a eu lieu la Révolution française ?"
   - Type : `QCM`
   - Explication : "La Révolution française a commencé en 1789 avec la prise de la Bastille."
   
   **Réponses** :
   - "1789" → ✅ Correcte
   - "1792" → ❌
   - "1815" → ❌

   **Question 3** :
   - Texte : "Qui était le roi de France en 1789 ?"
   - Type : `QCM`
   - Explication : "Louis XVI était roi de France de 1774 à 1792."
   
   **Réponses** :
   - "Louis XVI" → ✅ Correcte
   - "Louis XIV" → ❌
   - "Napoléon" → ❌

5. Cliquer **"Publier"** (en haut à droite)

✅ **Vérification** : Le quiz est publié

---

## ÉTAPE 10 : Vérifier l'API avec le Quiz (1 minute)

1. Allez sur : **http://localhost/quiz-wordpress/wp-json/wp/v2/quiz**
2. Vous devriez voir votre quiz en JSON avec tous les champs

✅ **Vérification** : Le quiz apparaît dans l'API

---

## ÉTAPE 11 : Tester sur Next.js (2 minutes)

1. **Ouvrir un terminal** dans `C:\xampp\htdocs\quizz`

2. **Redémarrer Next.js** (si déjà lancé) :
   ```bash
   # Arrêter avec Ctrl+C si nécessaire
   npm run dev
   ```

3. **Ouvrir** : http://localhost:3000

4. **Vérifier** :
   - ✅ Le quiz apparaît sur la page d'accueil
   - ✅ Vous pouvez cliquer dessus
   - ✅ Le lecteur de quiz s'ouvre
   - ✅ Vous pouvez répondre aux questions
   - ✅ Les résultats s'affichent

✅ **Vérification** : Tout fonctionne !

---

## 🎉 Félicitations !

Votre plateforme de quiz est maintenant **100% fonctionnelle** !

Vous pouvez maintenant :
- Créer autant de quiz que vous voulez
- Ajouter des questions
- Organiser par catégories
- Tout apparaîtra automatiquement sur Next.js

---

## 🆘 En Cas de Problème

### L'API ne répond pas
- Vérifiez que WordPress est accessible
- Vérifiez que les Custom Post Types ont "Show in REST API" activé
- Vérifiez le code CORS dans functions.php

### Les champs ACF n'apparaissent pas dans l'API
- Vérifiez que "Show in REST API" est coché dans les Settings du groupe ACF
- Vérifiez que ACF to REST API est activé

### Le quiz n'apparaît pas sur Next.js
- Vérifiez `.env.local` : `WORDPRESS_API_URL=http://localhost/quiz-wordpress`
- Redémarrez Next.js
- Vérifiez la console du navigateur (F12) pour les erreurs

---

**Besoin d'aide ?** Consultez les autres guides ou vérifiez les logs d'erreur.





