# Les lieux. Repère : la guide en (0, 0), la caméra côté -y, le mur du fond côté +y. Rien derrière ses jambes ni devant elle.
from base import *
import base

F, L_, N_, K_ = 'models-furniture', 'models-lighting', 'models-nature', 'models-containers-and-storage'
B_, C_, S_ = 'textures-wood', 'textures-concrete', 'textures-stone'

def piece(sol, mur, fond=2.7, l=6.4, h=3.3, plafond='#f4eee6', cote=None, plinthe='#f3ece2'):
    boite(0, -1.5, -.1, l + 1, 9.5, .1, sol, 0); boite(0, fond + .1, 0, l + 1, .2, h, mur, 0)
    boite(-l / 2 - .1, -1.5, 0, .2, 9.5, h, cote or mur, 0); boite(l / 2 + .1, -1.5, 0, .2, 9.5, h, cote or mur, 0); boite(0, -1.5, h, l + 1, 9.5, .1, M(plafond, .9), 0)
    if plinthe: boite(0, fond - .012, 0, l, .024, .13, M(plinthe, .45), .004)

def cafe():
    sol = photo(B_, 'diagonal_parquet', 1.6, clair=1.35, rug=.38, relief=.4); mur = photo(C_, 'clay_plaster', 2.4, teinte='#f3b8a2', melange=.8, rug=.85, relief=.5)
    piece(sol, mur, fond=2.7); blanc = M('#fbf7f0', .22, vernis=.4); chrome = M('#d9dcdf', .16, 1); noir = M('#1d1c1f', .4); laiton = M('#d8a657', .25, 1); cafe_ = M('#3a1d0e', .15)
    bois = photo(B_, 'american_walnut_veneer', 1.1, clair=1.5, relief=.3); clair_ = photo(B_, 'ash_veneer', 1.2, relief=.2); corail = M('#f0785c', .35, vernis=.3); creme = M('#fff3e2', .45)
    # Comptoir : façade en lattes, plateau clair
    boite(0, 1.75, .09, 4.7, .62, .93, M('#7c3527', .5)); boite(0, 1.78, 0, 4.6, .5, .1, noir)
    for i in range(47): boite(-2.3 + i * .1, 1.43, .12, .062, .035, .86, bois, .006)
    boite(0, 1.74, 1.02, 4.86, .76, .05, photo(S_, 'granite_tile', 1.4, teinte='#fff6ea', melange=.75, rug=.18, relief=0), .012)
    # Machine à expresso
    mx, my, mz = -.82, 1.78, 1.07
    boite(mx, my, mz + .05, .84, .5, .13, chrome, .02); boite(mx, my + .1, mz + .16, .84, .32, .3, corail, .035); boite(mx, my, mz + .42, .88, .52, .1, chrome, .03); boite(mx, my - .19, mz + .035, .74, .16, .02, noir, .004)
    for dx in (-.36, .36):
        for dy in (-.18, .18): cyl(mx + dx, my + dy, mz, .022, .055, noir)
    for dx in (-.2, .2): cyl(mx + dx, my - .15, mz + .3, .045, .12, chrome); cyl(mx + dx, my - .15, mz + .26, .038, .05, noir); tube([(mx + dx, my - .18, mz + .28), (mx + dx, my - .33, mz + .265)], .013, noir)
    for dx in (-.39, .39): tube([(mx + dx, my - .2, mz + .42), (mx + dx * 1.04, my - .25, mz + .3), (mx + dx * 1.02, my - .24, mz + .13)], .007, chrome)
    for i, dx in enumerate((-.06, 0, .06)): cyl(mx + dx, my - .066, mz + .33, .016, .012, M(['#ffd166', '#ffffff', '#ffffff'][i], .3, lum=.6 if i == 0 else 0), rot=(math.pi / 2, 0, 0))
    for i in range(6):
        for k in range(2 if i % 2 else 1): tasse(mx - .33 + i * .13, my + .02, mz + .52 + k * .045, blanc, .92, soucoupe=False)
    # Moulin, vitrine à gâteaux, caisse
    gx = -.24; boite(gx, 1.8, 1.07, .17, .24, .3, noir, .02); tour(gx, 1.8, 1.37, [(.03, 0), (.09, .1), (.095, .22), (.1, .23), (0, .24)], M('#5a3420', .1)); cyl(gx, 1.66, 1.15, .035, .05, chrome)
    vx = .74; boite(vx, 1.76, 1.07, 1.0, .5, .03, laiton, .004); boite(vx, 1.76, 1.31, .96, .46, .012, M('#ffffff', .02, verre=True), 0); boite(vx, 1.76, 1.5, 1.0, .5, .022, laiton, .004)
    for dx in (-.49, .49):
        for dy in (-.24, .24): boite(vx + dx, 1.76 + dy, 1.07, .016, .016, .44, laiton, .002)
    croute = M('#d9914a', .5); choco = M('#5b2c17', .4); rose = M('#f4a5b4', .4); fraise = M('#d6293a', .25)
    def muffin(x, y, z, haut_, c=.032): tour(x, y, z, [(0, 0), (c * .75, 0), (c, .042)], M('#f3e3c8', .7)); boule(x, y, z + .046, c * 1.12, haut_, (1, 1, .72))
    for i in range(5): muffin(vx - .36 + i * .18, 1.72, 1.1, [choco, croute, rose, choco, croute][i], .045)
    for i in range(2):
        cyl(vx - .26 + i * .5, 1.75, 1.32, .13, .012, blanc); cyl(vx - .26 + i * .5, 1.75, 1.334, .105, .085, [rose, choco][i], arrondi=.012)
        for k in range(8): a = k / 8 * math.tau; boule(vx - .26 + i * .5 + math.cos(a) * .078, 1.75 + math.sin(a) * .078, 1.427, .014, fraise if i == 0 else M('#fff3e0', .4))
    # Étagères au mur
    for z, l in ((1.72, 1.3), (2.12, 1.3)): boite(-1.35, 2.56, z, l, .26, .035, bois); [boite(-1.35 + d, 2.6, z - .12, .02, .16, .12, laiton, .002) for d in (-.6, .6)]
    for i in range(8): tasse(-1.92 + i * .16, 2.54, 1.755, [blanc, corail, creme][i % 3], 1.05, soucoupe=False)
    for i in range(4): tour(-1.86 + i * .24, 2.56, 2.155, [(0, 0), (.06, 0), (.065, .01), (.065, .15), (.05, .17), (0, .17)], M('#ffffff', .03, verre=True)); cyl(-1.86 + i * .24, 2.56, 2.16, .058, .1, [M('#4a2613', .7), M('#8a5a34', .8), M('#c98f3c', .8), M('#2e150a', .7)][i]); cyl(-1.86 + i * .24, 2.56, 2.325, .055, .025, clair_)
    # Ardoise
    ax = .42; boite(ax, 2.665, 1.55, 1.75, .05, 1.12, clair_, .008); boite(ax, 2.635, 1.61, 1.63, .02, 1.0, M('#262b2a', .8), 0); craie = M('#f7f3ea', .9)
    texte('MENU', ax, 2.62, 2.4, .17, M('#ffb59f', .9))
    for i, (a, b) in enumerate((('Coffee', '£2.50'), ('Tea', '£2.00'), ('Hot chocolate', '£3.20'), ('Cake', '£3.00'), ('Sandwich', '£4.50'))): texte(a, ax - .7, 2.62, 2.23 - i * .13, .092, craie, centre=False); texte(b, ax + .46, 2.62, 2.23 - i * .13, .092, craie, centre=False)
    # Suspensions
    for x in (-.95, 0, .95):
        tube([(x, 1.45, 3.3), (x, 1.45, 2.72)], .006, noir); tour(x, 1.45, 2.5, [(.17, 0), (.165, .03), (.1, .13), (.035, .19), (.03, .23), (0, .23)], M('#b8402a', .35, vernis=.5)); boule(x, 1.45, 2.54, .045, M('#ffd9a0', .3, lum=14)); lampe(x, 1.45, 2.44, 16, '#ffd9ae', .06)
    # Côtés : table et chaise à gauche, plante à droite
    objet(F, 'round_wooden_table_01', -1.12, .35, taille=.72, e=1); objet(F, 'dining_chair_02', -1.05, 1.02, rz=math.pi * .1, taille=.98)
    tasse(-.82, .22, .72, blanc, 1.25, cafe=cafe_); tasse(-1.02, .5, .72, corail, 1.25, cafe=cafe_)
    plante(.98, .85, creme, .62, sorte='anthurium_botany_01', hpot=.4, rp=.17)
    # Grande fenêtre hors champ à gauche : lumière du matin
    panneau(-3.0, -1.2, 1.9, 2.2, 2.2, 120, '#ffffff', (0.4, .8, .8)); panneau(2.4, -3.4, 2.8, 2.5, 1.5, 55, '#fffaf4', (0, 1, .8)); ciel('#ffffff', .3)
    return dict(expo=.35)

def valise(x, y, c, h=.62, rz=0):
    m = M(c, .3, vernis=.5); l = h * .68; boite(x, y, .06, l, .25, h, m, .05, rz); n = M('#26262b', .4); ca, sa = math.cos(rz), math.sin(rz)
    for i in range(5): d = (i - 2) * l * .17; boite(x + d * ca + .126 * sa, y + d * sa - .126 * ca, .12, .016, .012, h - .12, m, .004, rz)
    for d in (-.36, .36): cyl(x + d * l * ca, y + d * l * sa, 0, .03, .05, n)
    for d in (-.2, .2): cyl(x + d * l * ca, y + d * l * sa, h + .06, .009, .36, M('#c9ccd1', .2, 1))
    boite(x, y, h + .41, l * .5, .03, .03, n, .01, rz)

def gare():
    sol = briques('#d9dde2', '#cdd3da', '#a9b1ba', .6, .6, .3, 'sol', True); blanc = M('#f2f4f7', .4); bleu = M('#1f6fb5', .28, vernis=.6); marine = M('#16325a', .4); acier = M('#b9c0c8', .25, 1); verre = M('#4b6478', .08, .0, vernis=1); jaune = M('#ffcf4a', .5); noir = M('#17191d', .5)
    boite(0, -.6, -.2, 12, 6.4, .2, sol, 0); boite(0, 2.35, -.0, 12, .32, .008, jaune, 0); boite(0, 2.62, -.2, 12, .12, .21, M('#e9e6df', .7), .01); boite(0, 5, -1.1, 14, 5, .1, M('#4a4a4d', .9), 0)
    # Le train à quai
    y = 3.05; boite(0, y + 1.4, -.05, 14, 2.8, 2.9, bleu, .22); boite(0, y - .012, 1.05, 14, .03, .98, verre, .01); boite(0, y - .02, .62, 14, .03, .1, M('#ffffff', .3), 0); boite(0, y - .02, .3, 14, .03, .16, jaune, 0)
    for x in (-3.3, .62, 4.4):
        for d in (-.34, .34): boite(x + d, y - .035, -.02, .64, .05, 2.24, M('#f6c443', .3, vernis=.5), .02); boite(x + d, y - .066, .95, .42, .02, 1.02, verre, .02)
        boite(x, y - .06, 0, .012, .03, 2.2, noir, 0)
    for x in (-2.2, -1.1, 2, 3.1): boite(x, y - .03, 1.03, .05, .03, 1.02, M('#dfe5ec', .3), .01)
    for x in (-1.6, 1.7): panneau(x, y + .4, 1.9, .8, .3, 6, '#fff0cf', (x, y - 1, 1.2))
    # Toit et poteaux
    boite(0, 1.2, 3.5, 12, 5.4, .1, M('#eef2f6', .8), 0)
    for i in range(9): boite(-4 + i, 1.2, 3.36, .07, 5.4, .14, M('#2f5f93', .5), 0)
    for x in (-1.42, 1.5): cyl(x, 1.9, 0, .075, 3.4, M('#2f5f93', .4)); cyl(x, 1.9, 0, .12, .3, M('#2f5f93', .4)); [tube([(x, 1.9, 2.7), (x + s * .25, 1.9, 3.15), (x + s * .7, 1.9, 3.36)], .025, M('#2f5f93', .4)) for s in (-1, 1)]
    # Panneau des départs
    boite(.1, 1.62, 2.12, 1.72, .12, .86, noir, .02); [tube([(.1 + s * .6, 1.62, 2.98), (.1 + s * .6, 1.62, 3.4)], .014, acier) for s in (-1, 1)]; am = M('#ffc23d', .5, lum=2.2); bl = M('#eaf4ff', .5, lum=1.4)
    texte('DEPARTURES', .1, 1.555, 2.83, .092, bl)
    for i, (h, v, q) in enumerate((('10:15', 'London', '2'), ('10:32', 'Oxford', '4'), ('10:48', 'Brighton', '1'), ('11:05', 'Bristol', '3'))): z = 2.67 - i * .145; texte(h, -.68, 1.555, z, .088, am, centre=False); texte(v, -.3, 1.555, z, .088, am, centre=False); texte(q, .82, 1.555, z, .088, am)
    # Horloge, plaque, banc, valises
    cx, cz = -.98, 2.42; o = cyl(cx, 1.62, cz - .05, .25, .1, noir, rot=(math.pi / 2, 0, 0)); cyl(cx, 1.565, cz - .005, .225, .01, blanc, rot=(math.pi / 2, 0, 0)); tube([(cx, 1.62, cz + .24), (cx, 1.62, 3.4)], .014, acier)
    for k in range(12): a = k / 12 * math.tau; boule(cx + math.sin(a) * .185, 1.553, cz + math.cos(a) * .185, .011, noir)
    tube([(cx, 1.55, cz), (cx - .1, 1.55, cz + .07)], .009, noir); tube([(cx, 1.55, cz), (cx + .16, 1.55, cz + .0)], .007, noir)
    objet(F, 'painted_wooden_bench', -1.25, 1.35, rz=math.pi * .04, taille=.86); valise(.86, .55, '#ef5a4c', .62, -.25); valise(1.06, .95, '#2aa58f', .5, .2)
    panneau(-2.6, -2.6, 3.0, 3, 2, 130, '#ffffff', (.2, 1.5, 1)); panneau(2.8, -1.5, 3.2, 2, 2, 70, '#eaf3ff', (0, 2, 1)); ciel('#dcecff', .8); return dict(expo=.15)

def habit(x, y, z, c, l=.42, h=.62, manche=.17, ep=.05, rz=0, robe=False):
    """Un haut (ou une robe) sur un cintre."""
    d = M(c, .85); w = l / 2; bas = w * (1.45 if robe else .95); H = h * (1.55 if robe else 1)
    P = [(-.07, 0), (-w * .72, -.05), (-w - manche * .55, -.3), (-w - manche * .1, -.36), (-w * .82, -.2), (-w * .8, -H * .55), (-bas, -H), (bas, -H), (w * .8, -H * .55), (w * .82, -.2), (w + manche * .1, -.36), (w + manche * .55, -.3), (w * .72, -.05), (.07, 0), (0, -.045)]
    me = bpy.data.meshes.new('h'); me.from_pydata([(a, 0, b) for a, b in P], [], [tuple(range(len(P)))]); o = bpy.data.objects.new('h', me); bpy.context.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (0, 0, rz); me.materials.append(d)
    s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = ep; s.offset = 0; b = o.modifiers.new('b', 'BEVEL'); b.width = .018; b.segments = 3
    tube([(x - w * .6 * math.cos(rz), y - w * .6 * math.sin(rz), z - .035), (x, y, z + .03), (x + w * .6 * math.cos(rz), y + w * .6 * math.sin(rz), z - .035)], .006, M('#c99a62', .5)); tube([(x, y, z + .03), (x + .012, y, z + .075), (x, y, z + .1)], .003, M('#c9ccd1', .2, 1)); return o

def boutique():
    sol = photo(B_, 'ash_veneer', 1.8, clair=1.05, rug=.3, relief=.2); mur = photo(C_, 'clay_plaster', 2.6, teinte='#d9c6f0', melange=.82, rug=.9, relief=.35); piece(sol, mur); lait = M('#fbf8ff', .3, vernis=.3); laiton = M('#d8a657', .25, 1); bois = photo(B_, 'american_walnut_veneer', 1.1, clair=1.6, relief=.2); violet = M('#7a3fd0', .4, vernis=.3)
    cou = ['#ef5a7a', '#f7c548', '#2fb08e', '#4f9be8', '#f28a45', '#ffffff', '#8c5be0', '#2b3a67']
    # Portants au mur, à deux hauteurs
    for x0, z in ((-1.02, 1.92), (1.02, 1.92)):
        tube([(x0 - .5, 2.45, z), (x0 + .5, 2.45, z)], .013, laiton); [tube([(x0 + d, 2.7, z), (x0 + d, 2.45, z)], .011, laiton) for d in (-.47, .47)]
        for i in range(7): habit(x0 - .4 + i * .135, 2.45, z - .1, cou[(i * 3 + (x0 > 0) * 2) % 8], rz=math.pi / 2 - .32, robe=(x0 > 0 and i % 2 == 0))
    # Enseigne lumineuse et niche du centre
    boite(0, 2.62, .0, .86, .16, 2.05, lait, .02); boite(0, 2.53, .06, .76, .02, 1.93, M('#efe4fb', .7), 0)
    for z in (.45, .85, 1.25, 1.65): boite(0, 2.45, z, .78, .28, .025, bois, .004)
    for k, z in enumerate((.475, .875, 1.275)):
        for i in range(3):
            for j in range(4 - (i + k) % 2): boite(-.25 + i * .25, 2.44, z + j * .045, .2, .2, .04, M(cou[(i * 2 + j + k * 3) % 8], .9), .016)
    boite(-.2, 2.44, 1.675, .22, .16, .2, violet, .02); tube([(-.27, 2.44, 1.87), (-.2, 2.44, 1.98), (-.13, 2.44, 1.87)], .009, violet); boite(.18, 2.44, 1.675, .26, .15, .14, M('#ef5a7a', .4, vernis=.4), .03); tube([(.1, 2.44, 1.81), (.18, 2.44, 1.93), (.26, 2.44, 1.81)], .008, laiton)
    texte('COLOURS', 0, 2.6, 2.3, .3, M('#b06bff', .4, lum=5), ep=.012); lampe(0, 2.2, 2.4, 9, '#c79bff', .2)
    # Miroir, pouf, table basse avec sacs
    boite(-1.18, 1.25, .0, .56, .05, 1.72, laiton, .02, .35); boite(-1.17, 1.215, .04, .5, .02, 1.64, M('#eef2f5', .02, 1), .004, .35)
    objet(F, 'Ottoman_01', .98, .95, taille=.42)
    for x, y, c, h in ((-.98, .42, '#8c5be0', .36), (-.8, .62, '#ef5a7a', .28)): boite(x, y, 0, h * .8, .13, h, M(c, .5), .004, .15); [tube([(x - .06, y + s * .05, h), (x, y + s * .05, h + .1), (x + .06, y + s * .05, h)], .005, lait) for s in (-1, 1)]
    boite(0, .2, 0, 2.3, 1.7, .012, M('#f0c3d4', .98), .004); boite(0, .2, .001, 2.42, 1.82, .008, M('#fff7fb', .98), .004)
    for x in (-.8, 0, .8): tour(x, 1.3, 3.18, [(.0, .0), (.055, 0), (.06, .12), (0, .12)], M('#ffffff', .4)); boule(x, 1.3, 3.18, .035, M('#fff4e0', .3, lum=18)); lampe(x, 1.3, 3.05, 22, '#fff1dd', .05)
    panneau(-2.8, -1.6, 2.2, 2.2, 2.2, 100, '#ffffff', (.3, .8, .9)); panneau(2.4, -3.2, 2.8, 2, 1.5, 55, '#fff6ff', (0, 1.4, .8)); ciel('#ffffff', .35); return dict(expo=.2)

def supermarche():
    sol = briques('#f1f3f0', '#e6eae6', '#b9c2ba', .45, .45, .3, 'sol', True); piece(sol, M('#eef6ee', .8), fond=4.6, l=6.6, h=3.4, plinthe=None); vert = M('#2e9e5b', .4, vernis=.3); blanc = M('#fafbf9', .35); bois = photo(B_, 'ash_veneer', 1.0, clair=.95, relief=.2); gris = M('#c4cac8', .3, .7)
    C8 = ['#e8463c', '#f6b93b', '#3d8fe0', '#f2f2ee', '#8e44c9', '#2fae78', '#ef7f3a', '#e75a92', '#1f4f8f']
    def rayon(x0, l, y, h=2.15, rz=0, n=5):
        boite(x0, y + .2, 0, l, .06, h, blanc, 0)
        for k in range(n):
            z = .14 + k * (h - .2) / n; boite(x0, y, z - .035, l, .4, .035, blanc, .004); boite(x0, y - .205, z - .05, l, .012, .055, vert, .002); x = x0 - l / 2 + .05
            i = 0
            while x < x0 + l / 2 - .06:
                s = al.random(); c = C8[al.randrange(9)]; w = .07 + .05 * al.random(); nb = 2 + al.randrange(3)
                for q in range(nb):
                    if x + w > x0 + l / 2 - .02: break
                    if s < .4: boite(x + w / 2, y - .09, z, w * .93, .13, .2 + .06 * (s * 2), M(c, .45), .004); boite(x + w / 2, y - .157, z + .06, w * .6, .004, .07, M('#ffffff', .5), 0)
                    elif s < .75: cyl(x + w / 2, y - .1, z, w * .46, .14, M('#d8dadd', .25, .9), n=20); cyl(x + w / 2, y - .1, z + .012, w * .468, .114, M(c, .4), n=20)
                    else: tour(x + w / 2, y - .1, z, [(0, 0), (w * .42, 0), (w * .44, .01), (w * .44, .16), (w * .16, .21), (w * .16, .25), (0, .25)], M(c, .15, vernis=.6), 18)
                    x += w
                x += .012
    rayon(-1.28, 1.5, 4.25); rayon(.42, 1.75, 4.25); rayon(2.2, 1.6, 4.25)
    # Rayons sur les côtés, en fuite
    for s in (-1, 1):
        for y in (1.75, 2.75, 3.6): pass
    boite(0, 4.5, 2.42, 6.4, .06, .62, vert, 0); texte('FRESH & CO', .02, 4.45, 2.6, .34, M('#ffffff', .4, lum=1.6), ep=.012)
    # Étals de fruits et légumes, de chaque côté
    def fruits(x, y, c, r, f, nom, prix, rz=0):
        boite(x, y, 0, .74, .6, .5, bois, .006); [boite(x, y - .305, .06 + i * .15, .76, .018, .12, bois, .004) for i in range(3)]
        for i, (dx, dy, l, p) in enumerate(((0, -.31, .76, .02), (0, .31, .76, .02), (-.37, 0, .02, .6), (.37, 0, .02, .6))): boite(x + dx, y + dy, .5, l, p, .15, bois, .003)
        mt = M(c, .32, vernis=.35); tige = M(f, .8)
        for n, z in ((0, .57), (1, .57 + r * 1.35), (2, .57 + r * 2.6)):
            a = .32 - n * .07; b = .25 - n * .06; k = int(2 * a / (2.05 * r)); q = int(2 * b / (2.05 * r))
            for i in range(k + 1):
                for j in range(q + 1): X = x - a + r + i * 2 * r + al.uniform(-.006, .006); Y = y - b + r + j * 2 * r + al.uniform(-.006, .006); (X < x + a and Y < y + b) and (boule(X, Y, z + al.uniform(-.006, .006), r, mt, (1, 1, .93)), cyl(X, Y, z + r * .82, .004, r * .35, tige, n=8))
        tube([(x - .2, y - .3, .6), (x - .2, y - .3, .82)], .006, gris); boite(x - .02, y - .31, .78, .5, .012, .2, M('#ffffff', .5), .008); texte(nom, x - .02, y - .32, .895, .075, vert); texte(prix, x - .02, y - .32, .81, .07, M('#e8463c', .5))
    fruits(-.93, .95, '#d92f2b', .043, '#5a3a1c', 'Apples', '£2.00'); fruits(.93, .95, '#f58b1f', .045, '#3f7a34', 'Oranges', '£1.80'); fruits(-1.02, 2.0, '#7fb83a', .043, '#5a3a1c', 'Pears', '£2.20'); fruits(1.02, 2.0, '#e0352c', .036, '#2f8a3a', 'Tomatoes', '£1.50')
    for y in (.6, 2.2, 3.8):
        for x in (-1.1, 1.1): boite(x, y, 3.36, 1.0, .22, .03, M('#ffffff', .5, lum=7), .005); panneau(x, y, 3.33, 1.0, .25, 24, '#ffffff', (x, y, 0))
    panneau(0, -3.4, 2.9, 3, 1.5, 70, '#ffffff', (0, 2, .8)); ciel('#ffffff', .4); return dict(expo=.0)

def fenetre(x, y, z, l, h, cadre, vitre, n=(2, 2), appui=None):
    boite(x, y - .0, z, l + .14, .1, h + .14, cadre, .008); boite(x, y - .04, z + .07, l, .06, h, vitre, 0)
    for i in range(1, n[0]): boite(x - l / 2 + i * l / n[0], y - .065, z + .07, .035, .03, h, cadre, .003)
    for j in range(1, n[1]): boite(x, y - .065, z + .07 + j * h / n[1], l, .03, .035, cadre, .003)
    if appui: boite(x, y - .09, z - .06, l + .26, .2, .07, appui, .008)

def rue():
    dalle = photo(S_, 'floor_tiles_02', 1.5, clair=1.25, teinte='#d8d2c8', melange=.45, rug=.8, relief=.6); creme = M('#f6efe2', .55); vitre = M('#2b3a48', .04, vernis=1); noir = M('#141518', .4, vernis=.3); rouge = M('#c8102e', .25, vernis=.7); or_ = M('#e2b64a', .3, 1)
    boite(0, -1, -.1, 14, 7.5, .1, dalle, 0); boite(0, 3.0, -.14, 14, .2, .15, M('#b9b4aa', .8), .02); boite(0, 5.8, -.2, 14, 5.5, .08, photo(C_, 'concrete_floor_02', 2.2, clair=.42, rug=.8), 0); boite(0, 5.6, -.115, 14, .1, .006, M('#ffffff', .8), 0); boite(0, 9.4, -.14, 14, 1.9, .14, dalle, 0)
    # Rangée de maisons et de boutiques en face
    y = 10.3; F4 = [(-4.9, briques('#a5462f', '#8a3524'), '#1f5f4a', 'BOOKS'), (-1.62, briques('#d9b27c', '#c79a62', '#e9dcc4'), '#b3264a', 'MARKET ST. BAKERY'), (1.66, briques('#9c4a34', '#823a28'), '#1d3f78', 'FLOWERS'), (4.94, briques('#cda06a', '#b98a55', '#e6d8bf'), '#5a2a78', 'TOYS')]
    for i, (x, b, c, nom) in enumerate(F4):
        H = [7.6, 8.1, 7.3, 8][i]; boite(x, y + 2, 0, 3.24, 4, H, b, 0); boite(x, y - .06, H, 3.36, .3, .22, creme, .02); boite(x, y - .02, 3.12, 3.24, .16, .12, creme, .01); d = M(c, .35, vernis=.5)
        boite(x, y - .08, 0, 3.1, .2, 3.05, d, .01); boite(x, y - .2, 2.5, 3.0, .08, .48, d, .01); texte(nom, x, y - .25, 2.64, .23 if len(nom) > 10 else .3, or_, ep=.01); boite(x - .5, y - .16, .62, 1.75, .08, 1.7, vitre, 0); boite(x + 1.02, y - .16, .1, .84, .08, 2.2, vitre, 0); [boite(x - 1.37 + k * .58, y - .2, .62, .04, .04, 1.7, d, 0) for k in range(4)]; panneau(x - .5, y - .3, 1.6, 1.4, .8, 8, '#ffdca0', (x - .5, y - 3, .6))
        for k in range(3):
            tis = M(c if k % 2 else '#fff6ea', .8); 
        for q in range(9): o = boite(x - 1.36 + q * .34, y - .62, 2.28, .34, 1.0, .02, M(c if q % 2 else '#fff6ea', .8), 0); o.rotation_euler = (.42, 0, 0)
        for z in (3.7, 5.65):
            for dx in (-.85, .85): fenetre(x + dx, y - .02, z, .82, 1.35, creme, vitre, (2, 2), creme)
        if i % 2 == 0:
            for dx in (-.85, .85): boite(x + dx, y - .2, 3.62, .9, .2, .14, M('#3a2a20', .8), .01); [boule(x + dx - .38 + k * .07, y - .22 + al.uniform(-.05, .05), 3.8 + al.uniform(-.02, .05), .055, M(['#e8456a', '#ffffff', '#3f8a45', '#f4b63c'][al.randrange(4)], .8)) for k in range(12)]
    # Cabine téléphonique rouge
    cx, cy = -.95, 1.9; boite(cx, cy, 0, .92, .92, .12, noir, .01); boite(cx, cy, 2.18, .96, .96, .28, rouge, .02); boite(cx, cy, 2.46, .84, .84, .09, rouge, .04); boite(cx, cy - .485, 2.25, .78, .02, .15, M('#fff8ea', .4, lum=.8), 0); texte('TELEPHONE', cx, cy - .5, 2.285, .115, noir)
    for dx in (-.41, .41):
        for dy in (-.41, .41): boite(cx + dx, cy + dy, .12, .1, .1, 2.08, rouge, .01)
    boite(cx, cy, .12, .76, .76, .4, rouge, .01); boite(cx, cy, .5, .72, .72, 1.7, M('#dfeaf0', .02, verre=True), 0); boite(cx + .1, cy + .2, 1.1, .26, .14, .42, noir, .02)
    for f in (0, 1):
        for k in range(1, 7): z = .5 + k * .24; boite(cx, cy - .4, z, .74, .025, .025, rouge, 0) if f == 0 else boite(cx + .4, cy, z, .025, .74, .025, rouge, 0)
        for d in (-.23, .23): boite(cx + d, cy - .4, .5, .025, .025, 1.68, rouge, 0) if f == 0 else boite(cx + .4, cy + d, .5, .025, .025, 1.68, rouge, 0)
    # Lampadaire, bus, bacs à fleurs
    lx = 1.06; cyl(lx, 2.35, 0, .09, .5, noir); cyl(lx, 2.35, .5, .045, 2.35, noir, .035); tour(lx, 2.35, 2.85, [(.03, 0), (.09, .05), (.15, .36), (.17, .38), (.05, .5), (0, .56)], noir, 6); tour(lx, 2.35, 2.9, [(.085, 0), (.135, .29)], M('#fff2cf', .3, lum=2), 6); boite(lx - .3, 2.31, 2.18, .74, .03, .2, M('#f7f7f2', .4), .01); texte('MARKET STREET', lx - .3, 2.29, 2.245, .078, noir)
    boite(1.9, 6.7, .25, 5.6, 2.2, 3.9, rouge, .12)
    for z in (1.15, 2.95): boite(1.9, 5.59, z, 5.3, .03, .8, vitre, .02); [boite(-.62 + k * .95, 5.575, z, .05, .03, .8, rouge, 0) for k in range(6)]
    boite(1.9, 5.58, 2.2, 5.5, .03, .5, M('#fff3df', .5), 0); texte('THE PARK', 1.18, 5.555, 2.34, .27, M('#1d3f78', .5))
    for x in (.05, 3.9): cyl(x, 5.62, .3, .48, .16, noir, rot=(math.pi / 2, 0, 0)); cyl(x, 5.56, .37, .24, .06, M('#c9ccd1', .3, .9), rot=(math.pi / 2, 0, 0))
    objet(K_, 'planter_box_02', 1.05, 1.15, taille=.34); [objet('arbres', 'flower_gazania', .82 + i * .23, 1.14, .24, i, taille=.24, garde=lambda n, k='abc'[i % 3]: f'_{k}_' in n or n.endswith('_' + k)) for i in range(0)]
    for i, k in enumerate('abc'): objet(N_, 'anthurium_botany_01', .74 + i * .28, 1.15, .26, i * 2, taille=[.34, .4, .32][i], garde=lambda n, k=k: n.endswith('_' + k))
    soleil(.35, .8, -.75, 3.6, '#fff0d8', .012); grand_ciel(force=.1); return dict(expo=-.05)

def hotel():
    sol = photo(B_, 'diagonal_parquet', 1.6, clair=1.0, rug=.25, relief=.3); mur = photo(C_, 'clay_plaster', 2.6, teinte='#3b4a9c', melange=.86, rug=.9, relief=.3); piece(sol, mur, plafond='#f7f1e6', plinthe='#e9dcc6'); noyer = photo(B_, 'american_walnut_veneer', 1.1, clair=1.35, relief=.2, rug=.3); or_ = M('#dcae52', .22, 1); creme = M('#f7efe0', .5)
    # Boiserie basse, comptoir
    boite(0, 1.8, 0, 3.4, .62, 1.04, noyer, .01); boite(0, 1.76, 1.04, 3.56, .78, .05, photo(S_, 'granite_tile', 1.4, teinte='#f7f2ea', melange=.8, rug=.12, relief=0), .012); boite(0, 1.475, .06, 3.4, .02, .05, or_, .002); boite(0, 1.475, .95, 3.4, .02, .03, or_, .002)
    for i in range(6): boite(-1.4 + i * .56, 1.478, .2, .44, .018, .66, noyer, .006); boite(-1.4 + i * .56, 1.47, .25, .36, .012, .56, M('#5b3a22', .4, vernis=.4), .006)
    # Casier à clés
    boite(-.02, 2.62, 1.32, 1.5, .16, .98, noyer, .01)
    for i in range(6):
        for j in range(4):
            x = -.62 + i * .24; z = 1.37 + j * .225; boite(x, 2.545, z, .2, .02, .185, M('#2a1a10', .7), 0); n = 401 - j * 100 + i if False else (j + 1) * 100 + i + 1; texte(str(n), x, 2.53, z + .01, .042, or_)
            if (i * 3 + j) % 4: cyl(x, 2.52, z + .12, .02, .006, or_, rot=(math.pi / 2, 0, 0)); boite(x, 2.52, z + .055, .012, .006, .06, or_, .002)
    texte('RECEPTION', 0, 2.68, 2.44, .2, or_, ep=.012); [boite(s * .0, 2.68, 2.39, 1.4, .01, .008, or_, 0) for s in (1,)]
    # Sonnette, registre, fleurs, lampe
    tour(-.36, 1.55, 1.09, [(0, .012), (.075, .012), (.075, 0), (.08, 0), (.08, .018), (.062, .03), (.05, .06), (.02, .078), (0, .08)], or_); cyl(-.36, 1.55, 1.168, .008, .02, or_); boite(.42, 1.62, 1.09, .42, .28, .03, M('#fffdf6', .7), .004, .08); boite(.42, 1.62, 1.088, .45, .31, .012, M('#7a1f2e', .5), .004, .08)
    for x in (-.86, .92): cyl(x, 1.86, 1.09, .07, .02, or_); cyl(x, 1.86, 1.1, .012, .32, or_); tour(x, 1.86, 1.38, [(.15, 0), (.09, .2)], M('#fff1d2', .8, lum=1.6)); lampe(x, 1.86, 1.47, 7, '#ffd08a', .07)
    # Appliques, chariot à bagages, fauteuil
    objet(L_, 'Chandelier_01', 0, 1.0, 2.55, taille=.9); lampe(0, 1.0, 2.62, 26, '#ffdca6', .25)
    bx, by = 1.02, .85; boite(bx, by, .13, .74, .5, .04, M('#9c1f38', .95), .01); boite(bx, by, .1, .78, .54, .035, or_, .012); [cyl(bx + a, by + b, 0, .045, .09, M('#1b1b1f', .5)) for a in (-.3, .3) for b in (-.19, .19)]
    for b in (-.22, .22): tube([(bx - .34, by + b, .15), (bx - .34, by + b, 1.2), (bx - .2, by + b, 1.55), (bx, by + b, 1.66), (bx + .2, by + b, 1.55), (bx + .34, by + b, 1.2), (bx + .34, by + b, .15)], .017, or_)
    tube([(bx, by - .22, 1.66), (bx, by + .22, 1.66)], .017, or_); boite(bx - .08, by, .17, .5, .32, .36, M('#8a5a34', .45), .03); [boite(bx - .08 + d, by - .165, .17, .035, .012, .36, M('#e0b877', .5), .003) for d in (-.16, .16)]; boite(bx - .04, by, .535, .4, .28, .24, M('#2f8f86', .4, vernis=.4), .035); tube([(bx - .12, by - .1, .775), (bx - .04, by - .1, .83), (bx + .04, by - .1, .775)], .01, M('#1b1b1f', .5))
    plante(-1.02, .95, M('#dcae52', .3, 1), .74, sorte='anthurium_botany_01', hpot=.4, rp=.17)
    boite(0, .1, 0, 1.7, 5, .012, M('#a3203c', .98), .004); [boite(s * .76, .1, .001, .05, 5, .013, or_, 0) for s in (-1, 1)]
    panneau(-2.7, -1.8, 2.2, 2.2, 2.2, 95, '#fff4e2', (.2, 1.2, .9)); panneau(2.5, -3, 2.8, 2, 1.5, 55, '#ffffff', (0, 1.2, .8)); ciel('#ffffff', .3); return dict(expo=.3)

def restaurant():
    sol = photo(B_, 'diagonal_parquet', 1.5, clair=.8, rug=.35, relief=.4); mur = briques('#a8705a', '#8d5a48', '#c9b8a6'); piece(sol, mur, fond=3.4, l=7, plafond='#3a2a22', plinthe='#3b2418'); noir = M('#1a1719', .4); nappe = M('#fffaf2', .85); laiton = M('#d8a657', .25, 1); blanc = M('#fbf9f4', .2, vernis=.5); bois = photo(B_, 'american_walnut_veneer', 1.1, clair=1.3, relief=.2); verre = M('#ffffff', .02, verre=True)
    # Passe-plat et cuisine éclairée au fond
    boite(-.1, 3.36, 1.05, 1.62, .16, .98, bois, .012); boite(-.1, 3.3, 1.14, 1.44, .1, .8, M('#e9c79a', .8, lum=.25), 0); boite(-.1, 3.2, 1.02, 1.72, .34, .05, bois, .008); [boite(-.1, 3.22, 1.14 + k, 1.44, .02, .02, laiton, 0) for k in (.72,)]
    for i in range(6): x = -.68 + i * .23; tube([(x, 3.2, 1.86), (x, 3.2, 1.78)], .003, laiton); cu = M('#c9713e', .22, 1); cyl(x, 3.2, 1.66 - .02 * (i % 2), .07 + .012 * (i % 3), .09, cu); 
    for i in range(3): cyl(-.55 + i * .42, 3.16, 1.07, .14, .014, blanc); boule(-.55 + i * .42, 3.16, 1.095, .062, M(['#d9914a', '#5f9a3f', '#e0572f'][i], .6), (1, 1, .55)); 
    texte('The Little Kettle', 0, 3.27, 2.28, .26, M('#ffcf8a', .4, lum=5), ep=.012)
    # Tables dressées
    def table(x, y, s=1):
        cyl(x, y, .7, .47 * s, .025, nappe); tour(x, y, .3, [(.5 * s, 0), (.475 * s, .2), (.47 * s, .42), (.44 * s, .426)], nappe, 40); cyl(x, y, 0, .05, .7, noir); cyl(x, y, 0, .24, .03, noir)
        for a in (.25, math.pi + .2): px, py = x + math.cos(a) * .27 * s, y + math.sin(a) * .27 * s; tour(px, py, .726, [(0, .004), (.07, .002), (.115, .014), (.117, .018), (.07, .008), (0, .008)], blanc); boite(px, py - .0, .735, .06, .1, .01, M('#d3542b', .9), .004, .3)
        for a in (1.3, 4.3): gx, gy = x + math.cos(a) * .24 * s, y + math.sin(a) * .24 * s; tour(gx, gy, .726, [(0, .002), (.03, .002), (.005, .01), (.004, .08), (.03, .11), (.036, .15), (.03, .19), (.028, .19), (.033, .15), (.027, .113), (0, .09)], verre, 28)
        cyl(x, y, .726, .034, .05, M('#ffe9c4', .5, lum=1.5)); boule(x, y, .795, .012, M('#ffb84d', .5, lum=30), (.7, .7, 1.7)); lampe(x, y, .86, 3.5, '#ffb566', .02)
    table(-1.12, .85); table(1.14, 1.25); objet(F, 'dining_chair_02', -1.05, 1.62, rz=.1, taille=1.0); objet(F, 'dining_chair_02', 1.0, 2.0, rz=-.15, taille=1.0)
    # Guirlande et suspensions
    for k, y in enumerate((2.6, 1.0)):
        P = [(-3 + i * .3, y, 2.95 - .2 * abs(math.sin((i * .3) * math.pi / 2)) - .02) for i in range(21)]; tube(P, .006, noir)
        for i, p in enumerate(P[::1]): boule(p[0], p[1], p[2] - .055, .026, M('#ffdf9f', .3, lum=22), (1, 1, 1.25)); (i % 3 == 0) and lampe(p[0], p[1], p[2] - .12, 4.5, '#ffc98a', .04)
    # Vins au mur
    for s in (-1,): boite(-1.42, 3.25, 1.45, .62, .26, .03, bois); [tour(-1.62 + i * .13, 3.26, 1.48, [(0, 0), (.036, 0), (.037, .2), (.014, .26), (.014, .32), (0, .32)], M(['#1f3a24', '#3a0f1c', '#c8a84a', '#1f3a24'][i], .1, vernis=.8), 24) for i in range(4)]
    plante(1.32, 2.75, M('#2e2a2c', .5), .8, sorte='anthurium_botany_01', hpot=.42, rp=.17)
    panneau(-2.7, -2.2, 2.4, 2.2, 1.8, 75, '#fff0de', (.2, 1.4, .9)); panneau(2.4, -3.2, 2.7, 2, 1.5, 50, '#fff0dd', (0, 1.6, .8)); ciel('#ffe9d0', .22); return dict(expo=.45)

def meteo():
    """Le parc et son kiosque."""
    A = 'arbres'; terre = photo(S_, 'floor_pattern_01', 1.6, clair=1.7, teinte='#dcc9a6', melange=.45, rug=.9, relief=.5); blanc = M('#fbfaf5', .45); toit = M('#1f8fa6', .35, vernis=.4); fonce = M('#24343a', .4)
    # Pelouse : un sol vert et de vrais brins
    h = M('#5c9a3c', .95); N = h.node_tree.nodes; L = h.node_tree.links; n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3; n.inputs['Detail'].default_value = 8; r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = lin('#3f7a2a'); r.color_ramp.elements[1].color = lin('#86b84e'); L.new(n.outputs['Fac'], r.inputs[0]); L.new(r.outputs[0], N['Principled BSDF'].inputs['Base Color'])
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=60, y_subdivisions=60, size=40, location=(0, 14, -.03)); g = bpy.context.object; g.data.materials.append(h)
    # Allée qui part vers le kiosque
    P = [(-1.25, -4.5), (-1.0, 0), (-.72, 3), (-.75, 6.6), (.75, 6.6), (.72, 3), (1.0, 0), (1.25, -4.5)]; me = bpy.data.meshes.new('a'); me.from_pydata([(x, y, -.012) for x, y in P], [], [(0, 7, 6, 1), (1, 6, 5, 2), (2, 5, 4, 3)]); o = bpy.data.objects.new('a', me); bpy.context.collection.objects.link(o); me.materials.append(terre)
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=80, y_subdivisions=120, size=1, location=(0, 5.5, -.03)); g = bpy.context.object; g.scale = (9, 15, 1); bpy.ops.object.transform_apply(location=False, scale=True); g.data.materials.append(h); g.location.z = -.028
    ps = g.modifiers.new('herbe', 'PARTICLE_SYSTEM'); vg = g.vertex_groups.new(name='d')
    for v in g.data.vertices: x, y = v.co.x, v.co.y + 5.5; vg.add([v.index], 0 if abs(x) < 1.02 - .09 * max(y, 0) and y < 7 or math.hypot(x, y - 8.6) < 2 else 1, 'REPLACE')
    st = ps.particle_system.settings; st.type = 'HAIR'; st.count = 45000; st.hair_length = .09; st.hair_step = 3; st.root_radius = .5; st.tip_radius = .05; st.radius_scale = .007; st.child_type = 'INTERPOLATED'; st.rendered_child_count = 26; st.brownian_factor = .02; ps.particle_system.vertex_group_density = 'd'
    # Kiosque
    kx, ky = 0, 8.6; R = 1.75; cyl(kx, ky, 0, R + .25, .32, M('#d8d2c6', .8), n=8); cyl(kx, ky, .32, R + .12, .05, blanc, n=8); cyl(kx, ky - R - .3, 0, .6, .16, M('#d8d2c6', .8))
    for i in range(8):
        a = (i + .5) / 8 * math.tau; x, y = kx + math.cos(a) * R, ky + math.sin(a) * R; cyl(x, y, .37, .05, 2.3, blanc, n=20); b = (i + 1.5) / 8 * math.tau; x2, y2 = kx + math.cos(b) * R, ky + math.sin(b) * R
        tube([(x, y, 2.45), ((x + x2) / 2, (y + y2) / 2, 2.58), (x2, y2, 2.45)], .022, blanc)
        if i != 5:
            for z in (.55, 1.1): tube([(x, y, z), (x2, y2, z)], .02, blanc)
            for k in range(1, 9): t = k / 9; tube([(x + (x2 - x) * t, y + (y2 - y) * t, .55), (x + (x2 - x) * t, y + (y2 - y) * t, 1.1)], .009, blanc)
    tour(kx, ky, 2.66, [(R + .3, 0), (R + .32, .04), (R + .28, .1), (1.15, .55), (.5, 1.05), (.12, 1.4), (.06, 1.5), (.05, 1.75), (0, 1.8)], toit, 8); cyl(kx, ky, 2.6, R + .26, .07, blanc, n=8); boule(kx, ky, 4.48, .07, M('#e2b64a', .25, 1))
    # Arbres, buissons, banc, lampadaire
    for x, y, t, q, r in ((-4.2, 11, 6.5, 'tree_small_02', .5), (4.4, 12, 7.2, 'island_tree_01', 2), (-2.6, 6.2, 4.2, 'island_tree_01', 4), (3.0, 7.0, 4.6, 'tree_small_02', 1), (-7, 15, 8, 'island_tree_01', 1), (7, 16, 8, 'tree_small_02', 3), (0, 18, 8.5, 'tree_small_02', 2), (-3.4, 17, 9, 'tree_small_02', 5), (3.6, 18, 9, 'island_tree_01', 5), (-1.6, 15, 6, 'island_tree_01', 3), (1.9, 14.5, 6, 'tree_small_02', 4)): objet(A, q, x, y, -.05, r, taille=t)
    objet(F, 'painted_wooden_bench', -1.55, 2.3, rz=.35, taille=.86); lx = 1.3; cyl(lx, 2.6, 0, .07, .3, fonce); cyl(lx, 2.6, .3, .035, 2.1, fonce); boule(lx, 2.6, 2.52, .15, M('#fff9ea', .3, lum=.7)); cyl(lx, 2.6, 2.38, .07, .05, fonce)
    for s in (-1, 1):
        for i in range(9): k = 'abcdef'[i % 6]; objet(A, 'flower_gazania', s * al.uniform(.86, 1.2), al.uniform(.7, 1.8), -.02, al.random() * 6, taille=al.uniform(.14, .2), garde=lambda n, k=k: f'gazania_{k}_' in n)
        for i in range(3): objet(A, 'searsia_lucida', s * (2.0 + i * .5), 5.2 + i * 1.6, -.03, i * 2, taille=1.0 + .2 * i, garde=lambda n, k='bcd'[i]: f'lucida_{k}' in n)
    soleil(.4, .75, -.7, 3.8, '#fff1da', .012); grand_ciel(force=.1); return dict(expo=-.1)
