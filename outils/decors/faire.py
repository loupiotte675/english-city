# python3 faire.py <lieu> [n échantillons] [largeur] : rend un lieu dans /tmp/decors/<lieu>.png
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import base, lieux
nom = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 128; l = int(sys.argv[3]) if len(sys.argv) > 3 else 1000
base.neuf(); r = getattr(lieux, nom)() or {}; os.makedirs('/tmp/decors', exist_ok=True); base.rendre(f'/tmp/decors/{nom}.png', l, int(l * 1.6), n, **r)
