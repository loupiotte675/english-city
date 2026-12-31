# Ville C1, Studio City.
from lieux import *
from base import _fin
from lieux_b1 import horloge, E_


def humour():
    sol = photo(B_, 'brown_planks_07', .9, clair=.8, rug=.35, relief=.25); mur = briques('#a2553c', '#86432f', '#b8a08a'); piece(sol, mur, fond=2.7, plafond='#1c1418', plinthe=None); rouge = '#a8182c'; noir = M('#17141a', .4); ch = M('#c9cfd5', .2, 1)
    for s in (-1, 1): rideau(s * 1.45, 2.4, .02, 1.15, 3.28, rouge, 8)
    rideau(0, 2.32, 2.62, 4.2, .68, rouge, 26); tube([(-2.2, 2.3, 2.64), (2.2, 2.3, 2.64)], .018, M('#dcae52', .25, 1))
    neon('COMEDY', 0, 2.62, 2.12, .3, '#ffd25e', 6); neon('CLUB', 0, 2.62, 1.85, .22, '#ff7a8a', 5)
    # Micro sur pied, tabouret et verre d'eau
    mx, my = -.88, .95; cyl(mx, my, 0, .15, .025, noir); cyl(mx, my, .02, .013, 1.35, ch); tube([(mx, my, 1.36), (mx + .06, my - .06, 1.42)], .012, noir); o = cyl(mx + .085, my - .085, 1.4, .02, .15, noir, rot=(.75, 0, .78)); boule(mx + .14, my - .14, 1.535, .038, M('#9aa0a8', .45, .8)); tube([(mx, my, .3), (mx + .12, my + .1, .06), (mx + .5, my + .5, .012), (mx - .3, my + 1.0, .012)], .007, noir)
    objet(F, 'wooden_stool_01', .98, 1.1, taille=.68); tour(.98, 1.08, .68, [(0, 0), (.032, 0), (.036, .11), (.033, .11), (.029, .01), (0, .01)], M('#ffffff', .03, verre=True), 32); cyl(.98, 1.08, .69, .029, .07, M('#e4f3fa', .02, verre=True))
    # Rampe et projecteurs
    boite(0, .2, 0, 5, 6, .001, noir, 0)
    for s in (-1, 1):
        X = s * .85; tube([(X, 1.2, 3.3), (X, 1.2, 3.12)], .012, noir); cyl(X, 1.2, 2.92, .1, .2, noir, .13); cyl(X, 1.2, 2.905, .095, .01, M('#fff0cf', .4, lum=22))
        l = bpy.data.lights.new('s', 'SPOT'); l.energy = 260; l.color = lin(['#ffd9a0', '#ffc0c8'][s > 0])[:3]; l.spot_size = .75; l.spot_blend = .5; l.shadow_soft_size = .08; o = bpy.data.objects.new('s', l); o.location = (X, 1.0, 2.9); o.rotation_euler = (Vector((-X * .3, .6, 0)) - Vector((X, 1.0, 2.9))).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
    [(boite(-1.1 + i * .55, -.0 + 2.05, 0, .16, .12, .1, noir, .02), boule(-1.1 + i * .55, 2.0, .1, .035, M('#ffe2a0', .3, lum=14))) for i in range(5)]
    jour(60, '#ffeede', 45, .2); return dict(expo=.5)

def accents():
    """Le tour des accents : une agence de voyage, sa carte, son globe et ses panneaux."""
    sol = photo(B_, 'ash_veneer', 1.8, rug=.4, relief=.2); mur = photo(C_, 'clay_plaster', 2.6, teinte='#a9dbe4', melange=.88, rug=.9, relief=.3); piece(sol, mur); bois = photo(B_, 'american_walnut_veneer', 1.1, clair=1.5, relief=.2); or_ = M('#dcae52', .22, 1); blanc = M('#fffaf2', .5)
    # Carte du monde épinglée
    CARTE = ["....XXXXX....X......XXXXXXX....", "..XXXXXXX...XX..XXXXXXXXXXXXX..", "...XXXXXX.......XXXXXXXXXXXX...", "....XXXX.......XXXXXXXXXXXX....", ".....XX........XXXX..XX.XX.....", "......XXX......XXXXX..X..XX....", ".......XXXX.....XXXX......XX...", ".......XXX......XXX......XXXX..", "........XX.......X.......XXXX..", "........X...................X.."]
    boite(0, 2.67, 1.28, 2.35, .03, 1.12, bois, .008); boite(0, 2.65, 1.32, 2.27, .01, 1.04, M('#eaf6f5', .7), 0); tr = [M(c, .7) for c in ('#5fb39a', '#7cc4a4', '#f0b45a', '#e8896a')]
    for j, l in enumerate(CARTE):
        for i, c in enumerate(l): c == 'X' and boite(-1.02 + i * .068, 2.643, 2.2 - j * .09, .062, .004, .082, tr[0 if i < 11 else 1 if i < 20 else 2 if j < 6 else 3], .001)
    for x, z in ((-.7, 2.06), (.06, 2.12), (.0, 2.05), (.86, 1.55), (.12, 1.58)): boule(x, 2.61, z + .05, .024, M('#e0263c', .2, vernis=.6)); tube([(x, 2.61, z + .04), (x, 2.638, z)], .003, M('#c9cfd5', .2, 1))
    # Poteau indicateur
    px, py = -.76, 1.35; cyl(px, py, 0, .035, 2.12, M('#3a2a20', .6)); boule(px, py, 2.15, .055, or_); boite(px, py, 0, .3, .3, .05, M('#3a2a20', .6), .01)
    for i, (t, c, d) in enumerate((('LONDON', '#c8102e', .1), ('DUBLIN', '#1f8f5a', -.1), ('SYDNEY', '#f0a030', .1), ('NEW YORK', '#1f5fb0', -.08))): z = 1.88 - i * .2; boite(px + d, py - .05, z, .56, .025, .15, M(c, .4, vernis=.2), .012); texte(t, px + d, py - .068, z + .043, .095, blanc)
    # Globe sur une console
    boite(1.08, 1.7, 0, .8, .45, .78, bois, .01); [boite(1.08, 1.47, .1 + i * .32, .7, .014, .27, M('#8a6242', .5), .006) for i in range(2)]; [boule(1.08, 1.455, .24 + i * .32, .018, or_) for i in range(2)]
    gx, gy, gz = 1.0, 1.66, 1.06; m = M('#3f9fc4', .3, vernis=.5); N = m.node_tree.nodes; L = m.node_tree.links; n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 7; n.inputs['Detail'].default_value = 5; r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position = .53; e[0].color = lin('#2f8fc0'); e[1].position = .55; e[1].color = lin('#7fc07a'); ge = N.new('ShaderNodeNewGeometry'); L.new(ge.outputs['Position'], n.inputs['Vector']); L.new(n.outputs['Fac'], r.inputs[0]); L.new(r.outputs[0], N['Principled BSDF'].inputs['Base Color'])
    boule(gx, gy, gz, .19, m); cyl(gx, gy, .78, .1, .02, or_); cyl(gx, gy, .78, .014, .09, or_); tube([(gx + math.sin(a) * .215, gy, gz + math.cos(a) * .215) for a in [k * math.pi / 8 + .3 for k in range(9)]], .009, or_); livres(1.24, 1.44, 1.7, .78, .24)
    # Valises de voyage, tapis, horloges
    valise(1.08, .85, '#f0a030', .54, -.2); valise(-1.18, .72, '#0097b2', .46, .3); tapis(0, .3, 1.8, 1.5, '#fdf3df', '#0097b2'); suspension(0, 1.2, 2.66, '#f0a030'); jour(105); return dict(expo=.12)

def argot():
    """La rue de l'argot : un mur peint, la nuit qui tombe."""
    sol = photo(C_, 'concrete_floor_02', 2.2, clair=.95, rug=.6, relief=.4); mur = briques('#8d8a90', '#7a777e', '#5a585e', .3, .1); boite(0, 0, -.1, 12, 9, .1, sol, 0); boite(0, 3.1, 0, 12, .2, 6, mur, 0); noir = M('#1a1a1f', .5); ch = M('#aab2ba', .3, 1)
    # Fresque : des taches de couleur et de grandes lettres
    C = ['#ff4f8b', '#ffd23f', '#27c4c9', '#8a5bff', '#ff7a2f', '#5fe07a']
    for i in range(22): a = al.uniform(0, math.tau); r = al.uniform(.12, .34); cyl(al.uniform(-1.8, 1.8), 2.995 - i * .0004, al.uniform(1.25, 2.6), r, .002, M(C[i % 6], .75), rot=(math.pi / 2, 0, 0), arrondi=0)
    for t, x, z, s, c, d in (('YO!', -.78, 1.55, .72, '#ffffff', '#ff4f8b'), ('COOL', .86, 1.5, .4, '#fff3b0', '#8a5bff'), ('MATE', .72, 2.1, .34, '#ffffff', '#27c4c9')):
        for k, (dx, dz, co, e) in enumerate(((.035, -.035, '#17151d', 0), (0, 0, d, .006), (-.012, .012, c, .012))): o = texte(t, x + dx, 2.975 - e, z + dz, s, M(co, .6), ep=.002 + (.01 if k < 2 else 0)); o.data.offset = [.03, .022, 0][k]
    for i in range(26): x = al.uniform(-1.7, 1.7); h = al.uniform(.06, .4); boite(x, 2.985, al.uniform(1.0, 1.7) - h, .012, .002, h, M(C[i % 6], .6), 0)
    # Lampe de rue, panier de basket, néon
    neon('OPEN LATE', 0, 2.96, 2.75, .2, '#ff7ad0', 6); boite(1.62, 2.7, 0, .05, .05, 3.2, ch, .01)
    # Caisses, enceinte, bombes de peinture
    objet(K_, 'plastic_crate_01', -1.02, 1.5, rz=.2, taille=.32); objet(K_, 'plastic_crate_02', -1.05, 1.5, .32, rz=-.1, taille=.32); objet(E_, 'boombox', -1.0, 1.48, .64, .15, taille=.36)
    for i, c in enumerate(('#ff4f8b', '#27c4c9', '#ffd23f')): x, y = .72 + i * .11, .95 + .07 * (i % 2); cyl(x, y, 0, .034, .17, M(c, .3, .2)); cyl(x, y, .17, .026, .02, ch); cyl(x, y, .19, .014, .025, M('#ffffff', .4))
    o = boite(1.12, 1.55, .3, .2, .74, .018, M('#ff7a2f', .5), .008); o.scale = (1, 1, 1); o.rotation_euler = (0, 1.25, .1); [cyl(1.1 + .0 * a, 1.55 + a * .24, .28, .03, .04, M('#ffffff', .5), rot=(0, 1.25, 0)) for a in (-1, 1)]; boite(1.18, 2.35, 0, .62, .5, .9, M('#2f6f5a', .6), .03); boite(1.18, 2.33, .9, .66, .56, .05, M('#275c4b', .5), .015)
    boule(-.72, .85, .12, .12, M('#e8702a', .7))
    lampe(-1.5, 1.6, 2.4, 60, '#ff7ad0', .3); lampe(1.5, 1.4, 2.5, 60, '#6fd8ff', .3); panneau(0, -3, 3.4, 4, 2, 170, '#fff1dc', (0, 2.5, 1.2)); ciel('#5a5a9a', .5); return dict(expo=.25)

def bar():
    sol = photo(B_, 'diagonal_parquet', 1.5, clair=.7, rug=.3, relief=.3); mur = photo(C_, 'clay_plaster', 2.6, teinte='#5a2a14', melange=.9, rug=.9, relief=.3); piece(sol, mur, fond=2.9, plafond='#2a160c', plinthe=None); noyer = photo(B_, 'american_walnut_veneer', 1.1, clair=1.2, relief=.2, rug=.25); laiton = M('#dcae52', .2, 1); noir = M('#1a1417', .4)
    # Étagères rétroéclairées
    boite(0, 2.86, .95, 2.9, .06, 1.5, noyer, .01); boite(0, 2.82, 1.0, 2.7, .01, 1.35, M('#ffb866', .6, lum=1.1), 0); CB = ['#2f6b3a', '#8a4a12', '#c8902a', '#3a6fa8', '#a82a2a', '#e8d8b0', '#5a2a6a']
    for k, z in enumerate((1.1, 1.52, 1.94)):
        boite(0, 2.7, z - .03, 2.75, .22, .03, noyer, .004); x = -1.28
        while x < 1.28:
            r = al.uniform(.03, .042); h = al.uniform(.2, .32); c = CB[al.randrange(7)]; tour(x + r, 2.68, z, [(0, 0), (r, 0), (r, h * .6), (r * .36, h * .78), (r * .34, h), (0, h)], M(c, .08, vernis=1), 24); cyl(x + r, 2.68, z + h, r * .4, .02, laiton); cyl(x + r, 2.68, z + h * .18, r * 1.01, h * .28, M('#fff3dc', .6), arrondi=0); x += r * 2 + al.uniform(.012, .05)
    neon('CHEERS!', 0, 2.78, 2.5, .3, '#ffb347', 6)
    # Comptoir, tireuses, verres
    boite(0, 1.75, 0, 3.6, .55, 1.04, noyer, .01); boite(0, 1.7, 1.04, 3.75, .74, .06, M('#3a1d10', .12, vernis=1), .02); [boite(-1.5 + i * .6, 1.468, .16, .5, .02, .74, M('#4a2614', .4, vernis=.3), .008) for i in range(6)]; tube([(-1.9, 1.36, .22), (1.9, 1.36, .22)], .022, laiton)
    tube([(-.98, 1.75, 1.1), (-.98, 1.75, 1.42)], .035, laiton); tube([(-1.22, 1.75, 1.42), (-.74, 1.75, 1.42)], .035, laiton)
    for i in range(3): x = -1.16 + i * .18; tube([(x, 1.75, 1.42), (x, 1.62, 1.4), (x, 1.6, 1.33)], .011, laiton); boite(x, 1.75, 1.45, .035, .03, .17, M(['#a82a2a', '#e8b84a', '#2f6b3a'][i], .3, vernis=.5), .012)
    def pinte(x, y): tour(x, y, 1.1, [(0, 0), (.032, 0), (.042, .15), (.039, .15), (.03, .01), (0, .01)], M('#ffffff', .03, verre=True), 32); tour(x, y, 1.112, [(0, 0), (.029, 0), (.036, .1), (0, .1)], M('#e8981c', .08, vernis=1), 32); cyl(x, y, 1.212, .037, .025, M('#fff8e8', .8), .039)
    pinte(.62, 1.56); pinte(.78, 1.62)
    for i in range(3): tour(1.0 + i * .1, 1.72, 1.1, [(0, .002), (.03, .002), (.005, .01), (.004, .08), (.034, .12), (.036, .17), (.03, .19), (.033, .17), (.03, .125), (0, .09)], M('#ffffff', .02, verre=True), 28)
    for s in (-1, 1): objet(F, 'metal_stool_01', s * 1.02, 1.05, taille=.76)
    for x in (-.95, 0, .95): suspension(x, 1.5, 2.42, '#2f5a4a', 17, chaud='#ffbf7a', r=.15)
    [lampe(x, 2.5, 1.75, 5, '#ffb866', .3) for x in (-.8, .8)]; jour(62, '#ffe9d0', 50, .18); return dict(expo=.55)

def podcast():
    sol = photo(B_, 'ash_veneer', 1.8, clair=.75, rug=.4, relief=.2); piece(sol, M('#2e3468', .9), plafond='#20244a', plinthe=None); noir = M('#17181f', .45); bois = photo(B_, 'american_walnut_veneer', 1.1, clair=1.4, relief=.2); ch = M('#c9cfd5', .2, 1); A = [M('#4a55b8', .98), M('#39428f', .98), M('#5b6ee1', .98)]
    # Mousse acoustique en pyramides
    v = [(-1, 0, -1), (1, 0, -1), (1, 0, 1), (-1, 0, 1), (0, -1, 0)]
    for i in range(15):
        for j in range(9):
            x, z = -1.68 + i * .24, 1.02 + j * .24
            if -.62 < x < .62 and z > 2.05: continue
            me = bpy.data.meshes.new('p'); me.from_pydata([(a * .117, b * .075, c * .117) for a, b, c in v], [], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)]); o = bpy.data.objects.new('p', me); bpy.context.collection.objects.link(o); o.location = (x, 2.69, z); me.materials.append(A[(i // 3 + j // 3) % 3])
    boite(0, 2.62, 2.12, 1.05, .12, .4, noir, .02); boite(0, 2.555, 2.16, .95, .01, .32, M('#d8142c', .4, lum=2.6), .004); texte('ON AIR', 0, 2.545, 2.24, .22, M('#ffffff', .4, lum=3)); lampe(0, 2.3, 2.3, 9, '#ff4a5a', .3)
    # Table, console de mixage, micros sur bras
    boite(0, 1.8, .72, 3.0, .8, .05, bois, .01); [boite(s * 1.35, 1.8, 0, .06, .7, .72, noir, .006) for s in (-1, 1)]; boite(0, 1.5, .3, 2.6, .02, .42, M('#5b6ee1', .5), .006)
    o = boite(0, 1.72, .77, .78, .4, .07, noir, .015)
    for i in range(9): x = -.34 + i * .085; boite(x, 1.66, .84, .012, .2, .002, M('#4a4d58', .5), 0); boite(x, 1.6 + .035 * ((i * 5) % 4), .84, .034, .022, .018, M(['#ffffff', '#ff5a6a', '#ffd36a'][i % 3], .4), .004); [cyl(x, 1.8 + k * .045, .84, .013, .018, M(['#5b6ee1', '#4fd0a0', '#ff8a45'][k], .4)) for k in range(3)]
    for s in (-1, 1):
        x = s * .98; tube([(s * 1.4, 1.95, .77), (s * 1.38, 1.95, 1.3), (s * 1.0, 1.75, 1.42), (x - s * .06, 1.62, 1.3)], .013, noir); cyl(x - s * .06, 1.62, 1.1, .045, .17, noir, arrondi=.015); cyl(x - s * .06, 1.62, 1.13, .047, .05, M('#8f959e', .4, .9)); tube([(x - s * .06 + .075, 1.55, 1.12), (x - s * .06, 1.52, 1.19), (x - s * .06 - .075, 1.55, 1.12)], .004, noir)
        # casque
        hx = s * .62; tube([(hx - .085, 1.62, .82), (hx - .08, 1.66, .93), (hx, 1.68, .98), (hx + .08, 1.66, .93), (hx + .085, 1.62, .82)], .012, noir); [cyl(hx + t * .085, 1.62, .8, .042, .04, M('#ff8a45', .5), rot=(0, math.pi / 2, 0)) for t in (-1, 1)]
    ecran(-.0, 2.08, .98, .56, .32, '#141a3c')
    for i in range(24): h = .02 + .2 * abs(math.sin(i * 1.7) * math.cos(i * .6)); boite(-.24 + i * .021, 2.058, 1.14 - h / 2, .011, .002, h, M('#7fe0ff', .5, lum=2.2), 0)
    tasse(1.2, 1.62, .77, M('#ff8a45', .3, vernis=.5), 1.2, False); objet(F, 'mid_century_lounge_chair', -1.12, .85, rz=.6, taille=.98); plante(1.2, .95, M('#5b6ee1', .4, vernis=.4), .66, sorte='anthurium_botany_01', hpot=.38, rp=.16); tapis(0, .2, 1.8, 1.4, '#39428f', '#8f9cf0')
    [lampe(s * 1.4, 1.9, 2.6, 24, c, .3) for s, c in ((-1, '#7a8cff'), (1, '#c08bff'))]; spots((-.7, .7), 1.1, force=20); jour(75, '#f0f2ff', 55, .25); return dict(expo=.4)

def studio():
    """Le grand plateau télé du boss final : les deux guides côte à côte, donc rien au milieu."""
    sol = M('#1d1648', .1, vernis=.7); noir = M('#14111f', .4); or_ = M('#ffcf4a', .25, 1); boite(0, 0, -.1, 10, 9, .1, sol, 0); boite(0, 4.2, 0, 10, .2, 5, M('#2a1f70', .7), 0); [boite(s * 3.6, 0, 0, .2, 9, 5, M('#1a1446', .8), 0) for s in (-1, 1)]
    # Marches lumineuses et rideau de fond
    for i in range(3): o = cyl(0, 3.4, i * .14, 2.1 - i * .3, .14, M('#efeaff', .25, vernis=.5), n=96, arrondi=.01); cyl(0, 3.4, i * .14 + .1, 2.11 - i * .3, .02, M(['#ff5aa0', '#8a6bff', '#4fc3ff'][i], .4, lum=5), n=96, arrondi=0)
    for s in (-1, 1): rideau(s * 1.75, 3.95, 0, 1.5, 4.2, '#b01c50', 9)
    # Grande étoile et enseigne
    pts = [(math.sin(k / 10 * math.tau) * (.78 if k % 2 == 0 else .34), math.cos(k / 10 * math.tau) * (.78 if k % 2 == 0 else .34)) for k in range(10)]; me = bpy.data.meshes.new('e'); me.from_pydata([(a, 0, b) for a, b in pts], [], [tuple(range(10))]); o = bpy.data.objects.new('e', me); bpy.context.collection.objects.link(o); o.location = (0, 4.0, 1.75); o.modifiers.new('s', 'SOLIDIFY').thickness = .08; _fin(o, or_, .01, False)
    for k in range(10):
        (a, b), (c, d) = pts[k], pts[(k + 1) % 10]; [boule(a + (c - a) * t, 3.93, 1.75 + b + (d - b) * t, .024, M('#fff1c8', .3, lum=18)) for t in (0, .25, .5, .75)]
    texte('STUDIO', 0, 3.9, 2.62, .52, M('#ff7ab8', .4, lum=4.5), ep=.02); lampe(0, 3.5, 2.6, 20, '#ff8ac0', .3)
    # Projecteurs, caméras de côté
    for y in (1.6, 3.0):
        tube([(-3.4, y, 3.95), (3.4, y, 3.95)], .03, noir); tube([(-3.4, y, 3.75), (3.4, y, 3.75)], .03, noir); [tube([(-3.4 + i * .4, y, 3.75 + .2 * (i % 2)), (-3 + i * .4, y, 3.95 - .2 * (i % 2))], .012, noir) for i in range(17)]
        for i in range(4): X = -1.35 + i * .9; cyl(X, y, 3.42, .1, .24, noir, .14); cyl(X, y, 3.405, .095, .01, M(['#ff9ad0', '#fff2d8', '#a8c8ff', '#fff2d8'][i], .4, lum=20)); lampe(X, y - .05, 3.3, 34, ['#ff9ad0', '#fff2d8', '#a8c8ff', '#fff2d8'][i], .12)
    for s in (-1, 1):
        x, y = s * 1.18, 1.55; [tube([(x, y, .95), (x + math.cos(a) * .3, y + math.sin(a) * .3, .02)], .018, noir) for a in (.5, 2.6, 4.7)]; boite(x, y, 1.0, .22, .46, .26, M('#26242f', .4), .02, s * .5); cyl(x + s * -.12, y + .26, 1.05, .08, .22, noir, rot=(math.pi / 2, 0, s * .5)); boule(x, y - .24, 1.22, .014, M('#ff2a3a', .4, lum=14)); boite(x, y, 1.28, .05, .24, .05, noir, .01, s * .5)
    boite(0, .6, 0, 1.75, 5.4, .012, M('#b01c50', .98), .004); [boite(s * .86, .6, 0, .04, 5.4, .014, or_, 0) for s in (-1, 1)]
    panneau(0, -3, 3.2, 4, 2, 120, '#fff4ee', (0, 1.6, .9)); ciel('#8a80d0', .2); return dict(expo=.3)
