# python3 faire.py <lieu> [n échantillons] [largeur] : rend un lieu dans /tmp/decors/<lieu>.png
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import base, glob, importlib
MODS = [importlib.import_module(os.path.basename(f)[:-3]) for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lieux*.py")))]
nom = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 128; l = int(sys.argv[3]) if len(sys.argv) > 3 else 1000
base.neuf(); r = next(getattr(m, nom) for m in MODS if hasattr(m, nom))() or {}; os.makedirs('/tmp/decors', exist_ok=True); base.rendre(f'/tmp/decors/{nom}.png', l, int(l * 1.6), n, **r)
