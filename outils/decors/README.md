# Décors réalistes des lieux
Images `img/lieux/<lieu>.webp`, calculées avec Blender (Cycles). Objets et matières : Poly Haven (CC0), pris dans les dépôts GitHub `zuujis-cc0/polyhaven-…`.
- `base.py` : pièce, matières, objets, lumière, rendu. `lieux.py` (A1), `lieux_a2.py`, `lieux_b1.py`, `lieux_b2.py`, `lieux_c1.py` : une fonction par lieu (nom = `dessin` du quartier). `faire.py` : lance un rendu.
- `pip install bpy`, puis `PH=<dossier des objets> python3 faire.py cafe 40 800` → `/tmp/decors/cafe.png`, à passer en WebP (800 × 1280).
- `PH` contient `models-furniture`, `models-lighting`, `models-nature`, `models-containers-and-storage`, `models-electronics-and-appliances`, `textures-wood`, `textures-concrete`, `textures-stone` (chaque objet dans `<nom>/1k/`) et `arbres` (arbres et fleurs des îles d'Archipel ASR).
- La guide est en (0, 0). Horizon à 1,20 m : ses pieds tombent sur le sol. Rien derrière ses jambes, l'important entre x = -1 et 1 (largeur d'un téléphone).
- Nouveau lieu : la fonction, l'image, son nom dans `PHOTOS` (`dessins.js`), puis `construire.mjs --version`. Sans image, le dessin s'affiche.
