# Ville A2, Maplewood.
from lieux import *
from base import _fin
E_ = 'models-electronics-and-appliances'

def appart():
    sol = photo(B_, 'diagonal_parquet', 1.6, clair=1.4, rug=.4, relief=.3); mur = photo(C_, 'clay_plaster', 2.6, teinte='#f3d9a8', melange=.8, rug=.9, relief=.35); piece(sol, mur); bois = photo(B_, 'ash_veneer', 1.2, clair=.9, relief=.2)
    vue(.62, 2.69, 1.15, 1.05, 1.15, '#fffaf0', (2, 2), 2.4); rideau(-.02, 2.6, .5, .3, 2.05, '#e98a4a', 4); rideau(1.28, 2.6, .5, .3, 2.05, '#e98a4a', 4); tube([(-.3, 2.6, 2.56), (1.5, 2.6, 2.56)], .012, M('#3a2a20', .4))
    objet(F, 'Sofa_01', .82, 1.75, rz=-.06, taille=.92); [coussin(x, 1.62, .5, M(c, .95), r) for x, c, r in ((.38, '#d9702f', .2), (1.2, '#2f8f86', -.25))]
    # Bibliothèque
    boite(-.98, 2.52, 0, .92, .32, 2.02, bois, .008); [boite(-.98, 2.37, .1 + i * .38, .84, .04, .34, M('#7c5a38', .8), 0) for i in range(5)]
    for i in range(5):
        z = .1 + i * .38
        if i in (1, 3): livres(-1.38, -.95, 2.33, z, .27); tour(-.74, 2.33, z, [(0, 0), (.05, 0), (.08, .08), (.05, .16), (.03, .2), (.036, .22), (0, .2)], M(['#e8b84a', '#2f8f86'][i > 1], .3, vernis=.5))
        else: livres(-1.38 + (i % 4) * .2, -.6, 2.33, z, .27)
    lampe(-.98, 1.9, 1.6, 3, '#ffe0b0', .3)
    objet(F, 'side_table_01', -1.02, 1.15, taille=.5); tasse(-1.0, 1.05, .5, M('#d9702f', .3, vernis=.4), 1.2, cafe=M('#3a1d0e', .15)); plante(-1.15, 1.75, M('#fff3e2', .45), .6, sorte='calathea_orbifolia_01', hpot=.36, rp=.16)
    cyl(1.42, 2.35, 0, .14, .025, M('#26262b', .4)); tube([(1.42, 2.35, 0), (1.42, 2.35, 1.55)], .011, M('#26262b', .4)); tour(1.42, 2.35, 1.5, [(.2, 0), (.13, .26)], M('#fff0d0', .9, lum=1.3)); lampe(1.42, 2.35, 1.6, 9, '#ffcf8f', .1)
    tapis(0, .55, 2.0, 1.7, '#c9573a', '#f6e6cc'); suspension(0, 1.1, 2.62, '#2f8f86'); jour(105, '#fff6ea'); return dict(expo=.2)

def medecin():
    sol = briques('#e3efe9', '#d6e6de', '#a9c2b6', .5, .5, .3, 'sol', True); mur = M('#dff1ea', .8); piece(sol, mur, plinthe='#ffffff'); blanc = M('#fbfdfc', .3, vernis=.3); vert = M('#1c8f73', .5, vernis=.2); inox = M('#cfd6d8', .22, 1); boite(0, 2.69, .9, 6.4, .012, .1, vert, 0)
    # Table d'examen et papier
    boite(1.02, 1.55, .3, .62, 1.5, .34, blanc, .02); boite(1.02, 1.55, .64, .64, 1.55, .1, vert, .04); boite(1.02, 1.5, .742, .4, 1.4, .006, M('#ffffff', .9), .002); boite(1.02, 2.1, .72, .52, .4, .1, blanc, .04)
    # Test de vue
    boite(.72, 2.665, 1.22, .62, .03, 1.02, blanc, .008)
    for t, z, s in (('E', 2.0, .2), ('F P', 1.82, .14), ('T O Z', 1.66, .11), ('L P E D', 1.53, .085), ('P E C F D', 1.42, .065), ('E D F C Z P', 1.33, .048)): texte(t, .72, 2.645, z, s, M('#1b1f22', .8), police='nunito')
    # Bureau, ordinateur, armoire vitrée
    boite(-1.0, 2.42, .0, .95, .5, .82, blanc, .01); [boite(-1.23 + i * .46, 2.165, .06, .42, .015, .72, M('#eef6f3', .4), .006) for i in range(2)]; [boite(-1.05 + i * .1, 2.15, .4, .012, .02, .16, inox, .003) for i in range(2)]; boite(-1.0, 2.42, .82, 1.0, .54, .035, M('#bfe0d4', .35), .006)
    boite(-1.0, 2.58, 1.45, .95, .24, .72, blanc, .008); boite(-1.0, 2.452, 1.5, .87, .012, .62, M('#bfe0d8', .05, vernis=1), 0)
    for k in range(2):
        for i in range(7): x = -1.36 + i * .12; cyl(x, 2.44, 1.52 + k * .3, .032, .13 + .04 * (i % 3), M(['#e8792f', '#ffffff', '#3f8fd0', '#e8c23a', '#ffffff', '#2fae88', '#d8506a'][(i + k * 3) % 7], .3)); cyl(x, 2.44, 1.65 + k * .3 + .04 * (i % 3), .028, .022, blanc)
    ecran(-1.02, 2.36, 1.03, .44, .27, '#0f4a3d', textes=(('Patient', -.44, .78, '#ffffff'), ('Next: 10:30', -.44, .5, '#9ff0d5'), ('Temp. 37.2', -.44, .24, '#ffe28a')), taille=.036); clavier(-1.0, 2.16, .855, 0)
    # Potence de perfusion, tabouret, balance
    tube([(1.5, 2.3, 0), (1.5, 2.3, 1.9)], .012, inox)
    cyl(-.98, 1.2, .42, .19, .07, vert, arrondi=.02); cyl(-.98, 1.2, .1, .025, .33, inox); [tube([(-.98, 1.2, .12), (-.98 + math.cos(a) * .22, 1.2 + math.sin(a) * .22, .05)], .014, inox) for a in (.3, 1.56, 2.8, 4.1, 5.3)]
    plante(.36, 2.42, blanc, .5, sorte='calathea_orbifolia_01', hpot=.3, rp=.13); [(boite(x, 1.4, 3.26, 1.1, .3, .03, M('#ffffff', .5, lum=5), .004), panneau(x, 1.4, 3.22, 1.1, .3, 30, '#ffffff', (x, 1.4, 0))) for x in (-.8, .8)]
    jour(85); return dict(expo=.1)

def banque():
    sol = briques('#e9edf5', '#cfd8ea', '#a8b4cc', .7, .7, .3, 'sol', True); mur = photo(C_, 'clay_plaster', 2.6, teinte='#dfe8f8', melange=.85, rug=.8, relief=.2); piece(sol, mur, fond=3.0, h=3.6, plinthe='#ffffff'); marbre = photo(S_, 'granite_tile', 1.4, teinte='#f6f8fc', melange=.85, rug=.12, relief=0); or_ = M('#dcae52', .22, 1); bleu = M('#2a56ad', .4, vernis=.3); acier = M('#c3ccd6', .22, 1); noyer = photo(B_, 'american_walnut_veneer', 1.1, clair=1.4, relief=.2, rug=.3)
    # Porte de coffre
    cx, cz = 0, 1.72; R = lambda r, y, h, m: cyl(cx, y, cz - h / 2, r, h, m, rot=(math.pi / 2, 0, 0), n=72, arrondi=.012); R(.88, 2.98, .12, M('#8f9aa8', .3, 1)); R(.76, 2.9, .14, acier); R(.62, 2.82, .06, M('#aab5c2', .3, 1)); R(.2, 2.74, .12, or_)
    for k in range(12): a = k / 12 * math.tau; boule(cx + math.cos(a) * .69, 2.82, cz + math.sin(a) * .69, .034, or_)
    for k in range(5): a = k / 5 * math.tau + .3; tube([(cx, 2.68, cz), (cx + math.cos(a) * .38, 2.68, cz + math.sin(a) * .38)], .02, or_); boule(cx + math.cos(a) * .38, 2.68, cz + math.sin(a) * .38, .036, or_)
    # Colonnes, comptoir
    for x in (-1.32, 1.32): cyl(x, 2.6, .12, .17, 3.2, marbre, .15); boite(x, 2.6, 0, .46, .46, .12, marbre, .01); boite(x, 2.6, 3.26, .46, .46, .14, marbre, .01); cyl(x, 2.6, 3.18, .2, .08, or_)
    boite(0, 1.95, 0, 3.6, .55, 1.0, noyer, .01); boite(0, 1.92, 1.0, 3.75, .7, .05, marbre, .012); boite(0, 1.665, .08, 3.6, .02, .05, or_, .002)
    for i in range(6): boite(-1.5 + i * .6, 1.668, .2, .48, .018, .68, bleu, .006)
    for x in (-.72, .72): boite(x, 1.8, 1.08, .9, .014, .52, M('#e8f4fa', .02, verre=True), .002); boite(x, 1.8, 1.05, .94, .03, .03, or_, .003); boite(x, 1.8, 1.6, .94, .03, .025, or_, .003)
    ecran(-.86, 2.05, 1.24, .36, .23, '#173a7a', textes=(('Welcome!', -.42, .6, '#ffffff'), ('Next, please', -.42, .28, '#ffd98a')), taille=.036)
    for i in range(5): boite(.62 + i * .012, 2.02 - i * .004, 1.05 + i * .018, .2, .11, .016, M('#8fbf9a', .7), .003)
    for j in range(3): [cyl(.95 + j * .08, 1.98, 1.05 + k * .009, .03, .008, or_, arrondi=.001) for k in range(4 + j * 3)]
    # Distributeur
    boite(1.06, 1.0, 0, .62, .5, 1.52, M('#eef2f8', .35, vernis=.3), .03); boite(1.06, .745, 1.28, .56, .02, .2, bleu, .006); texte('CASH', 1.06, .73, 1.34, .1, M('#ffffff', .4, lum=1)); boite(1.06, .745, .92, .38, .02, .28, M('#122a55', .3, lum=.5), .004); texte('£50  £100', 1.06, .732, 1.04, .055, M('#ffffff', .5, lum=1.5)); [boite(.94 + (i % 3) * .06, .74, .68 + (i // 3) * .05, .045, .02, .035, acier, .003) for i in range(9)]; boite(1.06, .74, .54, .34, .02, .035, M('#101216', .5), 0)
    plante(-1.12, 1.15, M('#2a56ad', .35, vernis=.4), .72, sorte='anthurium_botany_01', hpot=.42, rp=.17); tube([(-1.45, .7, .0), (-1.45, .7, .95)], .02, or_)
    objet(L_, 'Chandelier_01', 0, 1.2, 2.75, taille=.8); lampe(0, 1.2, 2.8, 22, '#ffe6bd', .25); jour(105, amb=.4); return dict(expo=.15)

def poste():
    sol = briques('#efe3d8', '#e2d2c3', '#b89f8a', .5, .5, .3, 'sol', True); mur = photo(C_, 'clay_plaster', 2.6, teinte='#f4e6d8', melange=.85, rug=.9, relief=.25); piece(sol, mur, plinthe='#cf3f2c'); rouge = M('#cf2f22', .3, vernis=.5); blanc = M('#fdfaf6', .35); bois = photo(B_, 'ash_veneer', 1.1, clair=.95, relief=.2); or_ = M('#e2b64a', .3, 1); noir = M('#191a1d', .4)
    boite(0, 2.66, 2.28, 3.4, .08, .42, rouge, .01); texte('POST OFFICE', 0, 2.61, 2.41, .23, M('#fff3df', .4, lum=1.4), ep=.008)
    # Casiers et colis
    boite(-.02, 2.6, 1.1, 2.5, .24, 1.1, bois, .008)
    for i in range(6):
        for j in range(3):
            x = -1.05 + i * .412; z = 1.14 + j * .352; boite(x, 2.482, z, .37, .012, .31, M('#8a6844', .9), 0); s = al.random()
            if s < .45: carton(x + al.uniform(-.03, .03), 2.44, z, .25, .12, al.uniform(.14, .24), 0, ['#c99b62', '#d9ae78', '#b98a52'][al.randrange(3)])
            elif s < .85: [boite(x - .11 + k * .045, 2.44, z, .012, .13, al.uniform(.16, .24), M(['#ffffff', '#f3ead8', '#dfe9f4', '#f7d9cf'][k % 4], .8), .001, 0) for k in range(6)]
    # Comptoir, balance, tampon, carte postale
    boite(0, 1.8, 0, 3.4, .6, 1.0, blanc, .01); boite(0, 1.49, .1, 3.4, .02, .14, rouge, 0); boite(0, 1.78, 1.0, 3.55, .74, .045, bois, .01); lattes(0, 1.49, .32, 3.3, .6, M('#f0ddcb', .6), .11, .08, .02)
    boite(.72, 1.75, 1.045, .3, .26, .06, M('#dfe4e8', .3, .6), .01); boite(.72, 1.75, 1.105, .28, .24, .012, M('#f4f6f8', .2, .7), .003); carton(.72, 1.76, 1.117, .22, .18, .15, .2); boite(.72, 1.612, 1.055, .13, .012, .035, M('#0f2a1a', .4, lum=.2), 0); texte('1.2 kg', .72, 1.603, 1.063, .024, M('#7dffa0', .5, lum=2))
    carton(-.82, 1.86, 1.045, .34, .26, .22, -.15); carton(-.8, 1.86, 1.267, .24, .2, .13, .2, '#d9ae78'); cyl(-.42, 1.66, 1.045, .03, .03, rouge); cyl(-.42, 1.66, 1.075, .012, .06, M('#3a2a20', .4)); boule(-.42, 1.66, 1.145, .022, M('#3a2a20', .4)); boite(1.12, 1.7, 1.045, .16, .11, .003, M('#7fc0e8', .6), 0, .3)
    # Boîte aux lettres rouge et pile de colis
    bx, by = -1.0, .95; cyl(bx, by, 0, .235, .1, noir); cyl(bx, by, .1, .21, 1.2, rouge); cyl(bx, by, 1.3, .235, .05, rouge, arrondi=.015); tour(bx, by, 1.35, [(.23, 0), (.2, .05), (.1, .09), (0, .1)], rouge); boite(bx, by - .2, 1.12, .24, .04, .05, noir, .004); boite(bx, by - .2, .8, .17, .03, .2, M('#fff8ea', .5), .004); texte('LETTERS', bx, by - .218, .93, .034, noir)
    carton(1.02, 1.0, 0, .5, .42, .36, .1); carton(1.04, 1.02, .36, .4, .34, .28, -.15, '#d9ae78'); carton(1.0, 1.0, .64, .27, .24, .18, .3, '#b98a52')
    spots((-.8, 0, .8), 1.2); jour(100); return dict(expo=.2)

def halt(x, y, z, r=.075, l=.24, c='#24262a', rz=0):
    ch = M('#cdd3d8', .2, 1); n = M(c, .55); ca, sa = math.cos(rz), math.sin(rz)
    tube([(x - l / 2 * ca, y - l / 2 * sa, z + r), (x + l / 2 * ca, y + l / 2 * sa, z + r)], .013, ch)
    for s in (-1, 1): o = cyl(x + s * l * .36 * ca, y + s * l * .36 * sa, z + r - l * .11, r, l * .22, n, n=8, arrondi=.006); o.rotation_euler = (0, math.pi / 2, rz)

def sport():
    sol = M('#34373d', .85); N = sol.node_tree.nodes; piece(sol, photo(C_, 'clay_plaster', 2.4, teinte='#767d88', melange=.8, rug=.85, relief=.5), fond=3.2, plafond='#3a3d44', plinthe=None); orange = M('#ef6a1a', .4, vernis=.3); noir = M('#1b1d21', .45); ch = M('#cdd3d8', .2, 1); bois = photo(B_, 'ash_veneer', 1.1, relief=.2)
    boite(0, 3.19, 1.95, 7, .02, .12, orange, 0); [boite(i * 1.0 - 3, -.2, .0, .012, 7, .003, M('#4a4e56', .9), 0) for i in range(7)]; [boite(0, j * 1.0 - 2, 0, 7, .012, .003, M('#4a4e56', .9), 0) for j in range(6)]
    neon('NO PAIN, NO GAIN', 0, 3.14, 2.28, .2, '#ff8a3d', 5)
    # Miroir
    boite(.55, 3.17, .35, 1.7, .03, 1.5, M('#eef2f5', .02, 1), .004)
    # Râtelier d'haltères à gauche
    for z in (.32, .68, 1.04):
        boite(-1.12, 2.75, z, 1.15, .3, .035, noir, .004)
        for i in range(3): halt(-1.5 + i * .38, 2.72, z + .035, .062 + .012 * ((i + int(z * 10)) % 3), .27, ['#24262a', '#ef6a1a', '#2f8f86'][int(z * 3) % 3], math.pi / 2 - .5)
    for x in (-1.68, -.56): boite(x, 2.75, 0, .05, .34, 1.2, ch, .006)
    # Tapis de course à droite
    tx, ty = 1.12, 1.55; boite(tx, ty, .06, .74, 1.75, .13, noir, .03); boite(tx, ty - .05, .19, .5, 1.6, .012, M('#0f1012', .9), 0); [boite(tx + s * .32, ty - .05, .19, .1, 1.6, .02, orange, .006) for s in (-1, 1)]; [tube([(tx + s * .33, ty + .7, .15), (tx + s * .33, ty + .75, 1.2)], .028, ch) for s in (-1, 1)]; [tube([(tx + s * .33, ty + .74, 1.12), (tx + s * .33, ty + .25, 1.06)], .02, noir) for s in (-1, 1)]; boite(tx, ty + .74, 1.14, .7, .08, .32, noir, .03); boite(tx, ty + .695, 1.2, .5, .006, .2, M('#0e3a55', .4, lum=1.2), 0); texte('5.0 km', tx, ty + .685, 1.27, .08, M('#ffd36a', .5, lum=2))
    # Sac de frappe, ballons, banc
    tube([(-1.08, 1.5, 3.3), (-1.08, 1.5, 1.98)], .008, ch); cyl(-1.08, 1.5, .85, .17, 1.05, M('#b3261c', .4, vernis=.3), arrondi=.05); boite(-1.08, 1.5, 1.5, .345, .345, .06, noir, .15)
    boule(-.86, 2.15, .3, .3, M('#2f8f86', .35, vernis=.3)); halt(-.92, .72, 0, .09, .34, '#24262a', .4); halt(.86, .62, 0, .075, .3, '#ef6a1a', -.4); cyl(1.15, .55, 0, .035, .2, M('#3f9fe0', .15, vernis=.6)); cyl(1.15, .55, .2, .025, .03, noir)
    for x in (-.9, .9): boite(x, 1.3, 3.22, .1, 2.6, .05, M('#ffffff', .5, lum=6), .004); panneau(x, 1.3, 3.18, .2, 2.4, 45, '#ffffff', (x, 1.3, 0))
    jour(95, amb=.4); return dict(expo=.3)

def avion(x, y, z, e=1, rz=0, c='#5b6ee1'):
    avant = set(bpy.data.objects); b = M('#fafbfd', .25, vernis=.5); co = M(c, .3, vernis=.5); n = M('#26303c', .1, vernis=1); g = M('#c4ccd6', .3, .5); R = 2
    o = tour(0, 0, 0, [(0, -.0), (.5, .25), (1.1, .9), (1.6, 2), (1.9, 3.6), (R, 5.5), (R, 22), (1.8, 25), (1.2, 29), (.5, 32.5), (0, 33)], b, 64); o.rotation_euler = (0, math.pi / 2, 0)
    for s in (-1, 1):
        for i in range(24): boite(6 + i * .75, s * R * .955, .55, .32, .12, .45, n, .06)
        me = bpy.data.meshes.new('w'); me.from_pydata([(12, s * 1.6, -.8), (18, s * 1.6, -.8), (22, s * 15, .6), (20, s * 15, .6)], [], [(0, 1, 2, 3)]); w = bpy.data.objects.new('w', me); bpy.context.collection.objects.link(w); _fin(w, g); w.modifiers.new('s', 'SOLIDIFY').thickness = .35
        q = cyl(13, s * 5.2, -2.6, .95, 3.2, co); q.rotation_euler = (0, math.pi / 2, 0); q.location.z = -1.9
        me = bpy.data.meshes.new('e'); me.from_pydata([(28, s * .8, .8), (31.5, s * .8, .8), (33, s * 5, 1.2), (31.6, s * 5, 1.2)], [], [(0, 1, 2, 3)]); w = bpy.data.objects.new('e', me); bpy.context.collection.objects.link(w); _fin(w, co); w.modifiers.new('s', 'SOLIDIFY').thickness = .2
        boite(3.1, s * .55, 1.02, .5, .9, .42, n, .08)
    me = bpy.data.meshes.new('d'); me.from_pydata([(26, 0, 1.6), (31.5, 0, 1.2), (33.6, 0, 7.6), (31.4, 0, 7.6)], [], [(0, 1, 2, 3)]); w = bpy.data.objects.new('d', me); bpy.context.collection.objects.link(w); _fin(w, co); w.modifiers.new('s', 'SOLIDIFY').thickness = .35
    for a, dy in ((6, 0), (17, 1.8), (17, -1.8)): cyl(a, dy, -3.6, .1, 1.8, g); [cyl(a, dy + d, -4.1, .55, .4, M('#1b1c1f', .7), rot=(math.pi / 2, 0, 0)) for d in (-.35, .35)]
    from mathutils import Matrix
    bpy.context.view_layer.update(); T = Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(e, 4)
    for o in [o for o in bpy.data.objects if o not in avant]: o.matrix_world = T @ o.matrix_world

def aeroport():
    sol = briques('#e4e8f2', '#d5dbe9', '#aab3c9', .8, .8, .3, 'sol', True); blanc = M('#f7f9fc', .35); acier = M('#b9c1cb', .25, 1); noir = M('#17191d', .5); bleu = M('#4457c9', .4, vernis=.3); jaune = M('#f6c443', .5)
    boite(0, -.4, -.1, 9, 7.6, .1, sol, 0); boite(0, -.4, 3.5, 9, 7.6, .1, M('#eef1f6', .8), 0); [boite(s * 4, -.4, 0, .1, 7.6, 3.5, M('#e4e9f4', .7), 0) for s in (-1, 1)]
    # Baie vitrée, et l'avion dehors
    for x in (-3, -1.5, 0.02, 1.52, 3): boite(x, 3.3, 0, .07, .12, 3.5, blanc, .006)
    for z in (0, .9, 3.3): boite(0, 3.3, z, 9, .1, .07 if z else .22, blanc, .006)
    boite(0, 40, -4.6, 400, 74, .1, photo(C_, 'concrete_floor_02', 9, clair=.95, rug=.9, relief=0), 0); [boite(-30 + i * 6, 13, -4.49, 3, .3, .01, jaune, 0) for i in range(12)]; boite(0, 130, -4.6, 600, 110, .12, M('#7fae5e', 1), 0)
    avion(-7.6, 44, 5.2, .43, .06); [boite(-40 + i * 14, 74, -4.5, 12, 5, 5 + (i * 7 % 5), M(['#8fa2ba', '#7a8fa9'][i % 2], .7), .1) for i in range(8)]
    # Panneau de vols
    boite(.55, 2.55, 2.2, 1.35, .1, .62, noir, .015); [tube([(.55 + s * .5, 2.55, 2.8), (.55 + s * .5, 2.55, 3.5)], .012, acier) for s in (-1, 1)]; am = M('#ffc23d', .5, lum=2.2)
    for i, (h, v, g) in enumerate((('14:20', 'Lisbon', 'A4'), ('14:45', 'Rome', 'B2'), ('15:10', 'Dublin', 'A7'), ('15:35', 'Madrid', 'C1'))): z = 2.68 - i * .13; texte(h, -.06, 2.495, z, .085, am, centre=False); texte(v, .3, 2.495, z, .085, am, centre=False); texte(g, 1.08, 2.495, z, .085, am)
    boite(-.98, 2.4, 2.1, .62, .08, .34, jaune, .01); texte('GATE A4', -.98, 2.355, 2.22, .115, noir); [tube([(-.98 + s * .22, 2.4, 2.44), (-.98 + s * .22, 2.4, 3.5)], .01, acier) for s in (-1, 1)]
    # Sièges
    for s in (-1, 1):
        for i in range(2): x = s * (.92 + i * .58); y = 1.85; boite(x, y, .4, .5, .48, .07, bleu, .03); o = boite(x, y + .24, .46, .5, .07, .5, bleu, .03); o.rotation_euler = (-.16, 0, 0); boite(x + .27, y, .55, .04, .4, .03, noir, .01)
        boite(s * 1.2, y, .3, 1.3, .07, .06, acier, .01); [tube([(s * a, y - .22, .02), (s * a, y, .32), (s * a, y + .22, .02)], .018, acier) for a in (.85, 1.6)]
    valise(-.9, .75, '#f2b632', .6, .25); valise(.95, .7, '#ef5a4c', .52, -.2); valise(1.12, 1.15, '#2aa58f', .64, .15)
    soleil(.5, .8, -.6, 3, '#fff2dc', .015); grand_ciel(force=.085); panneau(0, -3, 3.2, 4, 2, 130, '#ffffff', (0, 1.5, .9)); return dict(expo=-.05)

def fete():
    sol = photo(B_, 'diagonal_parquet', 1.6, clair=1.2, rug=.35, relief=.3); mur = photo(C_, 'clay_plaster', 2.6, teinte='#8a2a52', melange=.88, rug=.9, relief=.3); piece(sol, mur, plafond='#5a2140', plinthe='#f6dce6'); blanc = M('#fffaf6', .4); C = ['#ff5a8a', '#ffd166', '#4fb3ff', '#7ddc8a', '#c08bff', '#ff8a45']
    # Banderole et guirlandes
    for i, l in enumerate('PARTY!'): x = -.7 + i * .28; z = 2.12 - .07 * math.sin(i / 5 * math.pi); o = boite(x, 2.6, z, .24, .012, .3, M(C[i], .7), .004); texte(l, x, 2.588, z + .08, .2, blanc)
    tube([(-1.0, 2.62, 2.5)] + [(-.84 + i * .28, 2.61, 2.44 - .07 * math.sin(max(0, min(1, (i - .5) / 5)) * math.pi)) for i in range(7)] + [(1.0, 2.62, 2.5)], .005, blanc)
    for k, y in enumerate((2.45, 1.0)):
        P = [(-3 + i * .24, y, 2.98 - .16 * abs(math.sin(i * .24 * math.pi / 1.6))) for i in range(26)]; tube(P, .005, M('#2a1a22', .6))
        for i, p in enumerate(P): boule(p[0], p[1], p[2] - .045, .024, M(['#ffe2a0', '#ffd0e0', '#d5ecff'][i % 3], .3, lum=20)); i % 4 == 0 and lampe(p[0], p[1] - .1, p[2] - .15, 5, '#ffd9a8', .05)
    # Table de fête au fond, gâteau, verres
    boite(0, 2.15, .72, 2.5, .62, .03, blanc, .006); r = rideau(0, 1.85, .04, 2.5, .69, '#fff3ee', 16)
    tour(0, 2.1, .75, [(0, 0), (.13, 0), (.03, .03), (.03, .12), (.2, .14), (.2, .15), (0, .15)], blanc); cyl(0, 2.1, .9, .17, .12, M('#ffb3c8', .5), arrondi=.015); cyl(0, 2.1, 1.02, .115, .1, M('#fff6ee', .5), arrondi=.015)
    for i in range(7): a = i / 7 * math.tau; cx, cy = math.cos(a) * .08, 2.1 + math.sin(a) * .08; cyl(cx, cy, 1.12, .006, .07, M(C[i % 6], .5)); boule(cx, cy, 1.205, .009, M('#ffb84d', .5, lum=30), (.8, .8, 1.7))
    for i in range(8): x = -1.1 + i * .16 + (.96 if i > 3 else 0); tour(x, 2.02 + .08 * (i % 2), .75, [(0, 0), (.026, 0), (.034, .1), (.031, .1), (.024, .008), (0, .008)], M('#ffffff', .03, verre=True), 24); cyl(x, 2.02 + .08 * (i % 2), .76, .027, .06, M(C[(i * 2) % 6], .1))
    for s in (-1, 1): cyl(s * .52, 2.2, .75, .12, .012, blanc); [boule(s * .52 + al.uniform(-.07, .07), 2.2 + al.uniform(-.06, .06), .79 + al.uniform(0, .03), .024, M(C[al.randrange(6)], .4)) for _ in range(16)]
    # Ballons en grappes, cadeaux, enceinte
    for s in (-1, 1):
        for i, (dx, dz, dy) in enumerate(((0, 1.75, 0), (.18, 1.95, .12), (-.16, 2.02, .1), (.04, 2.2, .05), (.22, 1.6, -.05))): ballon(s * (1.12 + dx * .6), 1.75 + dy, dz, C[(i * 2 + (s > 0)) % 6], .135, .9)
        ballon(s * .98, .9, .13, C[4 if s > 0 else 1], .12, 0); ballon(s * 1.2, 1.15, .14, C[2 if s > 0 else 0], .13, 0)
    def cadeau(x, y, l, h, c, r_, rz): boite(x, y, 0, l, l, h, M(c, .4), .006, rz); boite(x, y, 0, .05, l + .006, h + .004, M(r_, .3), .001, rz); boite(x, y, 0, l + .006, .05, h + .004, M(r_, .3), .001, rz); [boule(x + s * .05, y, h + .03, .045, M(r_, .3), (1.3, .6, .7)) for s in (-1, 1)]
    cadeau(-1.15, 1.55, .34, .3, '#4fb3ff', '#ffffff', .3); cadeau(1.15, 1.5, .38, .24, '#ffd166', '#ff5a8a', -.2)
    for i in range(110): x, y = al.uniform(-1.7, 1.7), al.uniform(-1.6, 1.6); boite(x, y, .001, .022, .022, .002, M(C[al.randrange(6)], .6), 0, al.random() * 3)
    lampe(-1.6, .8, 2.2, 30, '#ff7ab0', .3); lampe(1.6, .8, 2.2, 30, '#7ab8ff', .3); jour(80, '#fff0ea', 60, .3); return dict(expo=.4)

def salon():
    """Le coin de Kira : révisions, mode flemme, histoires."""
    sol = photo(B_, 'ash_veneer', 1.8, clair=1.0, rug=.4, relief=.2); mur = photo(C_, 'clay_plaster', 2.6, teinte='#bfe3d6', melange=.85, rug=.9, relief=.35); piece(sol, mur); bois = photo(B_, 'american_walnut_veneer', 1.1, clair=1.5, relief=.2)
    vue(-.78, 2.69, 1.05, .95, 1.25, '#ffffff', (2, 3), 2.4, 'ville'); objet(F, 'sofa_02', -.85, 1.9, rz=.05, taille=.78); [coussin(x, 1.8, .45, M(c, .95), r) for x, c, r in ((-1.2, '#f2b84a', .2), (-.5, '#f7f3ea', -.2))]
    for i, z in enumerate((1.2, 1.6, 2.0)): boite(.88, 2.56, z, 1.0, .26, .03, bois); livres(.42 + i % 2 * .3, 1.36 - (i + 1) % 2 * .3, 2.56, z + .03, .25)
    boite(.88, 2.5, 0, 1.0, .4, .55, bois, .01); objet(E_, 'television_02', .88, 2.48, .55, 0, taille=.44); plante(1.24, 1.55, M('#ffffff', .4), .7, sorte='anthurium_botany_01', hpot=.38, rp=.16); cadre(.05, 2.68, 1.55, .42, .56, '#f7f3ea', (('rond', .05, .62, .1, '#f2b84a'), ('boite', 0, .08, (.36, .18), '#1fa37e')))
    tapis(0, .6, 1.9, 1.6, '#f3e9d6', '#1fa37e'); objet(F, 'side_table_01', -1.12, .95, taille=.48); tasse(-1.1, .88, .48, M('#1fa37e', .3, vernis=.4), 1.2, cafe=M('#3a1d0e', .15)); suspension(0, 1.1, 2.62, '#f2b84a'); jour(105); return dict(expo=.15)
