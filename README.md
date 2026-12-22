# English City

Apprendre l'anglais en explorant une ville, quartier par quartier, de A1 à C1. Boss final : un épisode de série sans sous-titres.

- **Les villes** : 5 villes (A1 → C1) reliées par le train. Chaque quartier est une situation de la vie, avec sa guide, 5 à 8 leçons de 5 minutes et une mission (une vraie conversation). Test de niveau à la fin de chaque ville. Villes A1 (Rosebury) et A2 (Maplewood) complètes : 15 quartiers, 82 leçons, 15 missions, 1 454 mots.
- **Révision** : les mots appris reviennent juste avant d'être oubliés (répétition espacée), sous forme de jeu.
- **Mode flemme** : 1 minute suffit pour garder sa chaîne. Pas de culpabilité si on rate un jour.
- **Défi de la semaine** : un nouveau défi chaque semaine.
- **Audio** : voix anglaise du téléphone, à écouter et réécouter (bouton lent).
- **Écrire** : des petits textes dès A2, corrigés dans le téléphone avec l'explication de chaque faute repérée.
- **Parler** : des phrases à dire au micro, corrigées mot par mot (Chrome, avec internet), ou à l'écrit quand on ne peut pas parler.

Prochaine ville : Harbourton (B1).

PWA installable sur Android, fonctionne hors ligne. Zéro pub, aucun compte : tout reste dans le téléphone.

## Photos des guides

`img/guides/` : `emilie.jpg`, `manon.jpg`, `meghane.jpg`, `kira.jpg` (carrées, 600 px), crédits dans `credits.js`. Sans photo, un portrait illustré animé s'affiche.

## Rappel du soir

Une notification entre 20 h et 22 h, seulement si rien n'a été fait dans la journée. L'appli doit être en ligne (https).

1. Dans l'appli : Réglages › Rappel du soir › Activer, puis « Copier le code ».
2. Sur GitHub : Settings › Secrets and variables › Actions › New repository secret, nom `RAPPEL`, coller le code.

## Mettre à jour l'appli

Après chaque modification, changer `VERSION` dans `sw.js` (ex. `anglais-v2`) pour que les téléphones récupèrent la nouvelle version.
