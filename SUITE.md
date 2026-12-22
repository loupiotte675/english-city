# SUITE : finir English City, de B1 à C1

Si la session coupe et que la personne dit « continue » : lire ce fichier, puis CLAUDE.md, et reprendre à la première case vide. Travailler sur `main`, un commit par quartier.

## Avant chaque envoi
```
node outils/construire.mjs --version   # contrôle le contenu, fabrique sommaire.js et la liste de sw.js, VERSION + 1
node outils/jouer.mjs B1               # joue les leçons et missions (ville ou quartiers) jusqu'au bout
node outils/hors-ligne.mjs             # hors ligne + ancienne sauvegarde
node outils/rappel-test.mjs            # rappel du soir (si on y a touché)
```
Puis captures en 360 × 640 et 412 × 915, relecture de l'anglais, et envoi sur main.

## Étapes
### 1. Préparer le terrain
- [x] Contenu chargé ville par ville (`VILLES[].fichiers`, `contenu/sommaire.js`), hors ligne vérifié
- [x] Rappel du soir : départ tous les quarts d'heure, attend la bonne minute, un seul envoi par soir
- [x] Parade aux 60 jours : `.github/workflows/vivant.yml`
- [ ] Images en entier : emilie-cafe, meghane, kira, kira-coach (pas encore jointes : le rond avec le visage reste)

### 2. B1 Harbourton (≈ 1 050 mots)
- [x] Le Bureau
- [x] Appels et mails pro
- [x] Le Dépanneur
- [x] Raconter ses vacances
- [x] La Location de voitures
- [x] Les Infos (Laurine si son image arrive, sinon Méghane)
- [x] Test de niveau B1 (texte + écoute)

### 3. Le roman
- [x] ROMAN.md : plan complet
- [x] Espace « Mon roman » (onglet Histoires, `histoires.js`)
- [x] 10 chapitres A1
- [x] 10 chapitres A2
- [x] 15 chapitres B1

### 4. Les épisodes
- [x] SERIE.md : plan + lecteur d'épisodes
- [x] 6 épisodes B1

### 5. B2 Brightwell
- [x] Le Cinéma
- [x] Les Séries
- [x] Le Café-débat
- [x] Les Actualités
- [x] L'Entretien d'embauche
- [ ] Le Labo tech
- [ ] Test de niveau B2
- [ ] 15 chapitres B2 du roman
- [ ] 8 épisodes B2

### 6. C1 Studio City
- [ ] Le Club de l'humour
- [ ] Le Tour des accents
- [ ] La Rue de l'argot
- [ ] Le Bar des expressions
- [ ] La Radio
- [ ] Le Studio TV : boss final
- [ ] Test de niveau C1
- [ ] 15 chapitres C1 du roman
- [ ] 8 épisodes C1

### 7. 8 000 mots
- [ ] Packs de mots par thème dans Révision

### 8. Mes séries
- [ ] Lecteur vidéo local avec sous-titres

### Fin
- [ ] CLAUDE.md, README.md et SUITE.md à jour, bilan
