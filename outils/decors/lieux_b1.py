# Ville B1, Harbourton.
from lieux import *
from base import _fin
E_ = 'models-electronics-and-appliances'

def horloge(x, y, z, r, h, m, bord='#17191d', fond='#ffffff', nom=None, coul='#17191d'):
    cyl(x, y, z - .02, r, .04, M(bord, .4), rot=(math.pi / 2, 0, 0)); cyl(x, y - .022, z - .002, r * .9, .004, M(fond, .5), rot=(math.pi / 2, 0, 0), arrondi=0); n = M('#17191d', .5)
    for k in range(12): a = k / 12 * math.tau; boule(x + math.sin(a) * r * .74, y - .026, z + math.cos(a) * r * .74, r * .035, n)
    for a, l in (((h % 12 + m / 60) / 12 * math.tau, .45), (m / 60 * math.tau, .66)): tube([(x, y - .028, z), (x + math.sin(a) * r * l, y - .028, z + math.cos(a) * r * l)], r * .03, n)
    nom and texte(nom, x, y - .01, z - r - .13, .085, M(coul, .6))

def bureau():
    sol = photo(C_, 'concrete_floor_02', 2.4, clair=1.9, rug=.6, relief=.1, teinte='#c9cde0', melange=.6); mur = M('#eceefa', .85); piece(sol, mur, plinthe='#ffffff'); bois = photo(B_, 'ash_veneer', 1.2, relief=.2); bleu = M('#5b6ee1', .5)
    boite(1.6, 2.68, 0, 3.4, .03, 3.3, M('#5b6ee1', .8), 0)
    vue(-.9, 2.69, 1.0, 1.3, 1.45, '#2b2f3a', (3, 1), 2.4, 'ville')
    boite(.78, 2.65, 1.22, 1.15, .03, .98, M('#ffffff', .2, vernis=.4), .006); boite(.78, 2.63, 1.19, 1.15, .05, .03, M('#b9c0c8', .3, .8), .004); cr = M('#2a3a8a', .7); texte('MONDAY', .3, 2.632, 2.04, .1, cr, centre=False)
    for i in range(9): x = .36 + (i % 3) * .3; z = 1.72 - (i // 3) * .2; boite(x, 2.632, z, .15, .003, .15, M(['#ffd84d', '#ff8fae', '#7fdba0', '#8fc7ff'][(i * 3 + i // 3) % 4], .8), 0, 0); [boite(x - .01, 2.629, z + .1 - k * .035, .09 - .02 * (k % 2), .001, .006, M('#5a5f6c', .8), 0) for k in range(3)]
    for s, x in ((0, -1.0), (1, 1.02)):
        bureau_(x, 1.7, 1.25, .65, .74, bois); ecran(x - .16, 1.86, .93, .5, .3, ['#18305e', '#0f3d4a'][s], .12 if s == 0 else -.12, textes=(('Sales report', -.44, .78, '#ffffff'),), taille=.036)
        for k in range(5): boite(x - .3 + k * .075, 1.83 + (.0 if s else 0), .97, .045, .002, .05 + .03 * ((k * 2 + s) % 5), M(['#7fd1ff', '#ffd36a'][s], .5, lum=1.6), 0)
        clavier(x - .16, 1.6, .74); tasse(x + .36, 1.62, .74, M(['#5b6ee1', '#ff8a5c'][s], .3, vernis=.5), 1.2, False); [boite(x + .4, 1.86, .74 + i * .012, .22, .3, .011, M(['#ffffff', '#dfe6f5'][i % 2], .8), .001, al.uniform(-.1, .1)) for i in range(6)]
        boite(x + .3 * (1 if s else -1), 1.75, .06, .38, .5, .6, M('#f7f8fc', .4), .01)
    for s in (-1, 1):
        x, y = s * 1.0, 1.05; cyl(x, y, .42, .22, .07, M('#23262e', .8), arrondi=.03); o = boite(x, y - .2, .55, .4, .06, .44, M('#23262e', .8), .06, s * .2); cyl(x, y, .1, .025, .33, M('#b9c0c8', .2, 1)); [tube([(x, y, .12), (x + math.cos(a) * .25, y + math.sin(a) * .25, .05)], .015, M('#b9c0c8', .2, 1)) for a in (.3, 1.56, 2.8, 4.1, 5.3)]
    plante(.02, 2.38, M('#ffffff', .4), .62, sorte='calathea_orbifolia_01', hpot=.4, rp=.16); [(boite(x, 1.3, 3.0, .9, .09, .06, M('#ffffff', .5, lum=5), .004), panneau(x, 1.3, 2.97, .9, .12, 22, '#ffffff', (x, 1.3, 0))) for x in (-.75, .75)]
    jour(105); return dict(expo=.05)

def appels():
    sol = photo(B_, 'ash_veneer', 1.8, rug=.4, relief=.2); mur = photo(C_, 'clay_plaster', 2.6, teinte='#cfe0fa', melange=.85, rug=.9, relief=.25); piece(sol, mur); noyer = photo(B_, 'american_walnut_veneer', 1.1, clair=1.5, relief=.2); noir = M('#1c1e24', .4, vernis=.3)
    for x, n, h in ((-.82, 'LONDON', 10), (-.02, 'NEW YORK', 5), (.78, 'SYDNEY', 9)): horloge(x, 2.67, 2.2, .24, h, 10, '#3d7be0', '#ffffff', n, '#20427f')
    boite(0, 2.0, 0, 3.0, .65, .74, noyer, .01); boite(0, 1.97, .74, 3.1, .74, .035, M('#ffffff', .3, vernis=.3), .006)
    ecran(-.8, 2.12, .97, .62, .38, '#1b3f86', .1, textes=(('Inbox (12)', -.45, .82, '#ffffff'), ('Re: Meeting on Friday', -.45, .6, '#cfe0ff'), ('Your order 4021', -.45, .42, '#cfe0ff'), ('Thank you!', -.45, .24, '#ffe28a')), taille=.04)
    ecran(.86, 2.12, .97, .62, .38, '#123a34', -.1, textes=(('Incoming call...', -.45, .72, '#ffffff'), ('00:42', -.2, .34, '#8dffcf')), taille=.05); clavier(-.8, 1.82, .775, .1); clavier(.86, 1.82, .775, -.1)
    # Téléphone de bureau
    for x in (-.32, .4):
        o = boite(x, 1.82, .775, .22, .2, .05, noir, .015); boite(x + .04, 1.76, .825, .1, .06, .004, M('#9fd8c8', .3, lum=.4), .002); [boite(x + .01 + (i % 3) * .032, 1.86 - (i // 3) * .024, .825, .022, .015, .006, M('#e9ecf2', .5), .002) for i in range(9)]
        tube([(x - .075, 1.73, .85), (x - .078, 1.82, .862), (x - .075, 1.91, .85)], .019, noir); boule(x - .075, 1.735, .84, .028, noir); boule(x - .075, 1.905, .84, .028, noir)
    # Casque sur son pied, lettres, carnet
    cyl(1.28, 1.8, .775, .06, .012, noir); cyl(1.28, 1.8, .775, .008, .24, noir); tube([(1.2, 1.8, .9), (1.2, 1.8, .99), (1.28, 1.8, 1.05), (1.36, 1.8, .99), (1.36, 1.8, .9)], .011, noir); [cyl(1.28 + s * .08, 1.8, .87, .036, .035, M('#3d7be0', .5), rot=(0, math.pi / 2, 0)) for s in (-1, 1)]
    [boite(-1.28, 1.86, .775 + i * .006, .22, .13, .005, M(['#ffffff', '#f3ead8'][i % 2], .8), .001, al.uniform(-.3, .3)) for i in range(7)]
    for s in (-1, 1): boite(s * 1.0, 1.655, .1, .8, .02, .56, M('#3d7be0', .5, vernis=.2), .008)
    plante(-1.12, 1.05, M('#3d7be0', .4, vernis=.3), .66, sorte='anthurium_botany_01', hpot=.38, rp=.16); objet(F, 'mid_century_lounge_chair', 1.12, 1.05, rz=-.5, taille=1.0); tapis(0, .3, 1.9, 1.5, '#e8eefb', '#3d7be0'); spots((-.8, 0, .8), 1.3); jour(105); return dict(expo=.15)

def garage():
    sol = photo(C_, 'concrete_floor_02', 2.4, clair=1.6, rug=.35, relief=.2, teinte='#b9bcc2', melange=.5); mur = briques('#c9c4bb', '#b9b3a8', '#dcd8d0', .4, .2); piece(sol, mur, fond=4.6, l=7.6, h=3.7, plafond='#4a4d54', plinthe=None); orange = M('#f2842e', .35, vernis=.4); noir = M('#1b1c20', .55); ch = M('#c9cfd5', .2, 1); boite(0, 4.59, 0, 7.6, .02, 1.05, M('#f2994a', .6), 0); boite(0, 4.58, 1.05, 7.6, .02, .05, noir, 0)
    neon('GARAGE', 0, 4.5, 2.62, .42, '#ffb066', 5)
    # Voiture sur le pont
    avant = set(bpy.data.objects); voiture(.55, 3.15, '#2f7fc4', .16); 
    for o in [o for o in bpy.data.objects if o not in avant]: o.location.z += .62
    for x in (-.55, 1.65): boite(x, 3.1, .5, .3, 1.7, .1, orange, .02); boite(x, 3.1, 0, .22, .4, .5, noir, .02)
    # Panneau d'outils à gauche
    boite(-1.35, 4.55, 1.3, 1.1, .03, .95, M('#e9e4da', .7), .004)
    for i in range(6): x = -1.78 + i * .17; l = .3 + .07 * (i % 3); boite(x, 4.52, 1.72 - l * .5, .024, .014, l, ch, .006); [cyl(x, 4.52, 1.7 + s, .035, .016, ch, rot=(math.pi / 2, 0, 0)) for s in (l * .5, -l * .5)]
    for i in range(4): x = -1.7 + i * .2; boite(x, 4.52, 1.36, .035, .03, .12, M(['#d8402e', '#f2b632'][i % 2], .4), .012); cyl(x, 4.52, 1.48, .007, .14, ch)
    # Servante, pneus, bidons
    sx, sy = -1.02, 1.6; boite(sx, sy, .12, .62, .44, .78, M('#d8402e', .3, vernis=.5), .015); [boite(sx, sy - .225, .17 + i * .145, .56, .012, .125, M('#e2513e', .3, vernis=.5), .006) for i in range(5)]; [boite(sx, sy - .24, .245 + i * .145, .42, .02, .016, ch, .004) for i in range(5)]; boite(sx, sy, .9, .66, .48, .03, noir, .008); [cyl(sx + a, sy + b, 0, .05, .1, noir) for a in (-.24, .24) for b in (-.15, .15)]
    boite(sx - .1, sy - .02, .93, .3, .05, .02, ch, .006, .4); cyl(sx + .16, sy + .05, .93, .05, .16, orange); cyl(sx + .16, sy + .05, 1.09, .02, .05, noir)
    for i in range(4): x = 1.05 + .02 * (i % 2); o = tour(x, 1.65, .0 + i * .19, [(.19, .02), (.2, 0), (.31, .0), (.335, .03), (.335, .155), (.31, .185), (.2, .185), (.19, .165)], M('#1c1d20', .85)); [boite(x + math.cos(k / 14 * math.tau) * .333, 1.65 + math.sin(k / 14 * math.tau) * .333, .03 + i * .19, .012, .012, .125, M('#0f1012', .9), 0, k / 14 * math.tau) for k in range(14)]
    objet(K_, 'metal_jerrycan', .82, 1.12, rz=.3, taille=.36); objet(K_, 'plastic_crate_01', -.92, .95, rz=.2, taille=.28)
    for x in (-1.0, 1.0): boite(x, 2.2, 3.5, .14, 3.6, .05, M('#ffffff', .5, lum=6), .004); panneau(x, 2.2, 3.45, .25, 3.4, 60, '#ffffff', (x, 2.2, 0))
    jour(110, amb=.4); return dict(expo=.15)

def plage():
    sable = photo(C_, 'clay_plaster', 1.6, teinte='#ecd3a2', melange=.8, rug=1, relief=1.2); bois = photo(B_, 'ash_veneer', 1.1, relief=.2); blanc = M('#fdfaf4', .7)
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=160, y_subdivisions=160, size=1, location=(0, 4, 0)); g = bpy.context.object; g.scale = (26, 17, 1); bpy.ops.object.transform_apply(location=False, scale=True)
    for v in g.data.vertices:
        X, Y = v.co.x, v.co.y + 4; v.co.z = -.02 + (.035 * math.sin(X * 2.1 + Y) * math.sin(Y * 1.7 - X * .6) + .02 * math.sin(X * 5.3) * math.sin(Y * 4.7)) * min(1, max(0, (abs(X) - .3) * 1.2 + max(0, Y - .5) * .5)) - max(0, Y - 6.4) * .11
    g.data.materials.append(sable); [setattr(p, 'use_smooth', True) for p in g.data.polygons]
    # Mer
    m = M('#17a0b8', .06); N = m.node_tree.nodes; L = m.node_tree.links; p = N['Principled BSDF']; ge = N.new('ShaderNodeNewGeometry'); s = N.new('ShaderNodeSeparateXYZ'); L.new(ge.outputs['Position'], s.inputs[0]); mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = 7; mr.inputs[2].default_value = 45; L.new(s.outputs['Y'], mr.inputs[0]); r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = lin('#7fdcd6'); r.color_ramp.elements[1].color = lin('#0f6fa8'); L.new(mr.outputs[0], r.inputs[0]); L.new(r.outputs[0], p.inputs['Base Color'])
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.1; n.inputs['Detail'].default_value = 7; mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.5, 1.8, 1); L.new(ge.outputs['Position'], mp.inputs[0]); L.new(mp.outputs[0], n.inputs['Vector']); b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .5; b.inputs['Distance'].default_value = .25; L.new(n.outputs['Fac'], b.inputs['Height']); L.new(b.outputs[0], p.inputs['Normal'])
    boite(0, 207, -.2, 900, 400, .1, m, 0)
    for k, y in enumerate((7.55, 8.5, 10.2)): tube([(-12 + i * 1.2, y + .16 * math.sin(i * 1.3 + k * 2) + .08 * math.sin(i * 3.1), -.085) for i in range(21)], .055 - .012 * k, M('#ffffff', .9))
    # Parasol, transats, serviette
    def parasol(x, y, h, r, c1, c2):
        tube([(x, y, 0), (x + .05, y, h)], .02, blanc)
        for i in range(8):
            v = [(0, 0, 0)]; a0, a1 = i / 8 * math.tau, (i + 1) / 8 * math.tau
            v = []; f = []
            for u in range(7): t = u / 6; [v.append((math.cos(a0 + (a1 - a0) * w / 4) * r * t, math.sin(a0 + (a1 - a0) * w / 4) * r * t, -.42 * t ** 1.7 * r / 1.0 - .03 * math.sin(w / 4 * math.pi) * -t)) for w in range(5)]
            for u in range(6): [f.append((u * 5 + w, u * 5 + w + 1, u * 5 + w + 6, u * 5 + w + 5)) for w in range(4)]
            me = bpy.data.meshes.new('p'); me.from_pydata(v, [], f); o = bpy.data.objects.new('p', me); bpy.context.collection.objects.link(o); o.location = (x + .05, y, h); _fin(o, M(c1 if i % 2 else c2, .85)); o.modifiers.new('s', 'SOLIDIFY').thickness = .008
        boule(x + .05, y, h + .02, .03, blanc)
    parasol(-1.25, 2.2, 2.15, 1.05, '#ff6f59', '#fff6e8'); parasol(3.4, 6.2, 2.1, 1.05, '#ffc93d', '#ffffff')
    def transat(x, y, rz, c):
        from mathutils import Matrix
        a = set(bpy.data.objects)
        for s_ in (-.29, .29): tube([(s_, .55, .78), (s_, -.55, .02)], .016, bois); tube([(s_, -.5, .34), (s_, .5, .02)], .016, bois)
        [tube([(-.29, q, z), (.29, q, z)], .014, bois) for q, z in ((.55, .78), (-.5, .34))]
        v = []; f = []
        for i in range(11): t = i / 10; [v.append((w, -.5 + 1.05 * t, .34 + .44 * t - .3 * math.sin(t * math.pi) * (1 - t * .45))) for w in (-.27, .27)]
        for i in range(10): f.append((2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2))
        me = bpy.data.meshes.new('t'); me.from_pydata(v, [], f); o = bpy.data.objects.new('t', me); bpy.context.collection.objects.link(o); _fin(o, M(c, .9)); o.modifiers.new('s', 'SOLIDIFY').thickness = .008
        bpy.context.view_layer.update(); T = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(rz, 4, 'Z')
        for q in [q for q in bpy.data.objects if q not in a]: q.matrix_world = T @ q.matrix_world
    transat(-1.0, 1.85, .45, '#ffd15c'); transat(1.2, 2.3, -.5, '#2fb3a8')
    # Bateau, château de sable, ballon, coquillages, palmiers à droite
    v = M('#ffffff', .8); boite(5.2, 38, -.15, 3.4, 1.1, .55, M('#ffffff', .4), .25); me = bpy.data.meshes.new('v'); me.from_pydata([(5.1, 38, .6), (5.1, 38, 6.2), (2.9, 38, .8), (5.3, 38, .6), (5.3, 38, 5.4), (7.0, 38, .8)], [], [(0, 1, 2), (3, 4, 5)]); o = bpy.data.objects.new('v', me); bpy.context.collection.objects.link(o); _fin(o, v); cyl(5.2, 38, .3, .05, 6.1, bois)
    sx, sy = .98, .95; [(cyl(sx + a, sy + b, 0, .085, h, sable, .07), tour(sx + a, sy + b, h, [(.08, 0), (0, .1)], sable)) for a, b, h in ((-.15, -.05, .2), (.15, -.05, .2), (0, .12, .3))]; boite(sx, sy - .03, 0, .3, .12, .14, sable, .01); cyl(sx, sy + .12, .4, .003, .13, blanc); boite(sx + .035, sy + .12, .48, .07, .002, .045, M('#ff6f59', .7), 0)
    for k in range(6): a = k / 6 * math.tau; 
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=.17, location=(-.95, .85, .16), rotation=(.5, .4, 0)); o = bpy.context.object; [o.data.materials.append(M(c, .25, vernis=.6)) for c in ('#ff5a5f', '#ffffff', '#ffc93d', '#ffffff', '#2f9be0', '#ffffff')]
    for q in o.data.polygons: q.use_smooth = True; q.material_index = int((math.atan2(q.center.y, q.center.x) + math.pi) / math.tau * 5.999)
    for i in range(16): boule(al.uniform(-1.4, 1.4), al.uniform(-1.2, 3), .0, al.uniform(.01, .022), M(['#fff3e4', '#f4b9a0', '#e8d2b8'][i % 3], .5), (1, 1.3, .5))
    soleil(.45, .8, -.72, 4.2, '#fff0d6', .012); grand_ciel(force=.11); return dict(expo=.12)

def location():
    sol = briques('#eceff3', '#dfe4ea', '#b9c1ca', .9, .9, .3, 'sol', True); mur = photo(C_, 'clay_plaster', 2.6, teinte='#f6f1ec', melange=.85, rug=.9, relief=.2); piece(sol, mur, fond=5.2, l=8, h=3.6, plinthe=None); rouge = M('#d2492a', .3, vernis=.5); blanc = M('#ffffff', .3, vernis=.3); noir = M('#1b1c20', .4)
    boite(0, 5.17, 2.3, 8, .04, .85, rouge, 0); texte('CAR HIRE', 0, 5.14, 2.52, .5, M('#ffffff', .4, lum=1.5), ep=.01); vue(-1.5, 5.19, .5, 1.5, 1.6, '#2b2f3a', (2, 1), 2.2, 'ville'); vue(1.5, 5.19, .5, 1.5, 1.6, '#2b2f3a', (2, 1), 2.2, 'ville')
    cyl(.35, 3.6, 0, 2.3, .1, M('#f7f9fb', .25, vernis=.5), n=96, arrondi=.02); cyl(.35, 3.6, 0, 2.34, .04, M('#d2492a', .3, lum=.8), n=96)
    avant = set(bpy.data.objects); voiture(.35, 3.6, '#f2b22e', .32)
    for o in [o for o in bpy.data.objects if o not in avant]: o.location.z += .1
    # Comptoir à gauche avec les clés, brochures à droite
    boite(-1.12, 1.55, 0, .8, .55, 1.0, blanc, .02); boite(-1.12, 1.27, .12, .8, .012, .76, rouge, .004); boite(-1.1, 1.53, 1.0, .9, .65, .04, photo(B_, 'american_walnut_veneer', 1.1, clair=1.5, relief=.2), .008); ecran(-1.12, 1.62, 1.2, .38, .24, '#5a1d10', .15, textes=(('Booking', -.42, .68, '#ffffff'), ('3 days: £96', -.42, .32, '#ffd98a')), taille=.04)
    for i in range(3): x = -.86 + i * .06; boite(x, 1.32, 1.04, .03, .07, .014, noir, .006, .3 * i); tube([(x, 1.36, 1.05), (x + .02, 1.4, 1.052), (x, 1.43, 1.05)], .004, M('#c9cfd5', .2, 1))
    boite(1.12, 1.6, 0, .52, .34, .05, noir, .01); boite(1.12, 1.72, .05, .5, .03, 1.45, blanc, .01)
    for j in range(3):
        boite(1.12, 1.62, .4 + j * .36, .48, .1, .02, M('#c9cfd5', .3, .8), .004)
        for i in range(3): boite(.97 + i * .15, 1.61, .42 + j * .36, .12, .03, .24, M(['#2f8f86', '#f2b22e', '#3d7be0', '#d2492a'][(i + j) % 4], .5), .003); boite(.97 + i * .15, 1.593, .52 + j * .36, .09, .002, .09, M('#ffffff', .6), 0)
    plante(-1.0, .85, blanc, .6, sorte='calathea_orbifolia_01', hpot=.36, rp=.16); [cyl(1.0, .75, 0, .13, .02, noir), cyl(1.0, .75, 0, .02, .92, M('#c9cfd5', .2, 1))]; tube([(1.0, .75, .86), (1.5, 1.0, .72), (2.0, 1.2, .86)], .016, rouge)
    for x in (-1.1, 0, 1.1): boite(x, 2.4, 3.42, .7, .7, .03, M('#ffffff', .5, lum=4), .004); panneau(x, 2.4, 3.39, .7, .7, 34, '#ffffff', (x, 2.4, 0))
    jour(100, amb=.35); return dict(expo=-.3)

def infos():
    sol = M('#1b1840', .12, vernis=.6); noir = M('#15141f', .4); boite(0, .2, -.1, 9, 8.6, .1, sol, 0); boite(0, 3.4, 0, 9, .2, 4, M('#1d1950', .7), 0); [boite(s * 3.4, 0, 0, .2, 8, 4, M('#15123a', .8), 0) for s in (-1, 1)]; bl = M('#5fa8ff', .4, lum=3); vio = M('#8a6bff', .4, lum=3); ch = M('#c9cfd5', .2, 1)
    # Mur d'images avec une carte de points
    boite(0, 3.24, 1.05, 2.9, .06, 1.6, noir, .01); boite(0, 3.2, 1.1, 2.8, .02, 1.5, M('#122a6e', .4, lum=.8), 0)
    CARTE = ["....XXXXX....X......XXXXXXX....", "..XXXXXXX...XX..XXXXXXXXXXXXX..", "...XXXXXX.......XXXXXXXXXXXX...", "....XXXX.......XXXXXXXXXXXX....", ".....XX........XXXX..XX.XX.....", "......XXX......XXXXX..X..XX....", ".......XXXX.....XXXX......XX...", ".......XXX......XXX......XXXX..", "........XX.......X.......XXXX..", "........X...................X.."]
    pt = M('#7fc4ff', .5, lum=2.4)
    for j, l in enumerate(CARTE):
        for i, c in enumerate(l): c == 'X' and cyl(-1.26 + i * .084, 3.185, 2.42 - j * .115, .028, .006, pt, rot=(math.pi / 2, 0, 0), n=12, arrondi=0)
    boite(-.98, 3.18, 1.12, .62, .02, .2, M('#e0263c', .4, lum=2.2), .004); texte('LIVE', -.98, 3.165, 1.16, .15, M('#ffffff', .4, lum=2)); boite(.36, 3.18, 1.12, 1.95, .02, .2, M('#ffffff', .5, lum=1), .004); texte('BREAKING NEWS', .36, 3.165, 1.16, .15, M('#2a1f8a', .5))
    for x in (-1.75, 1.75): boite(x, 3.2, .3, .08, .1, 3, vio, .01)
    boite(0, 3.27, 2.9, 3.8, .05, .05, bl, 0)
    # Table du présentateur, derrière elle
    o = cyl(0, 2.0, .0, 1.15, .92, M('#f4f6fc', .25, vernis=.5), n=96, arrondi=.02); o.scale = (1.25, .5, 1); o = cyl(0, 2.0, .92, 1.24, .05, M('#2a2470', .2, vernis=.6), n=96, arrondi=.015); o.scale = (1.25, .5, 1); o = cyl(0, 2.0, .3, 1.165, .05, bl, n=96); o.scale = (1.25, .5, 1)
    [boite(.62 + i * .015, 1.85, .97 + i * .006, .24, .17, .005, M('#ffffff', .7), 0, .1 * i) for i in range(4)]; tasse(-.6, 1.8, .97, M('#8a6bff', .3, vernis=.5), 1.1, False)
    # Caméras et projecteurs
    for s in (-1, 1):
        x, y = s * 1.05, .95; [tube([(x, y, .95), (x + math.cos(a) * .32, y + math.sin(a) * .32, .02)], .018, noir) for a in (.5, 2.6, 4.7)]; cyl(x, y, .9, .05, .12, noir); boite(x, y, 1.02, .2, .42, .24, M('#26262f', .4), .02, s * .5); o = cyl(x - s * -.1, y + .25, 1.06, .07, .2, noir, rot=(math.pi / 2, 0, -s * -.5)); boite(x, y - .05, 1.28, .05, .2, .05, noir, .01, s * .5); boule(x, y - .22, 1.24, .014, M('#ff2a3a', .4, lum=12))
        for i in range(2): X = s * (.5 + i * .8); tube([(X, 1.4, 3.6), (X, 1.4, 3.2)], .012, noir); o = cyl(X, 1.4, 3.0, .09, .2, noir, .12); cyl(X, 1.4, 2.985, .085, .01, M('#fff4dc', .4, lum=18)); lampe(X, 1.35, 2.9, 24, '#eef0ff', .1)
    tube([(-3, 1.4, 3.55), (3, 1.4, 3.55)], .025, noir); lampe(-1.6, 2.6, 1.5, 24, '#6b8cff', .3); lampe(1.6, 2.6, 1.5, 24, '#a06bff', .3); jour(70, '#eef0ff', 60, .15); return dict(expo=.35)
