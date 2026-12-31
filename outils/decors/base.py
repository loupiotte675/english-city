# Base des décors réalistes : une pièce, des matières, des objets, la lumière, et le rendu (Blender, moteur Cycles).
# Objets et matières : Poly Haven (domaine public, CC0). Voir README.md dans ce dossier.
import bpy, math, os, sys, random
from mathutils import Vector
PH = os.environ.get('PH', '/home/claude/ph')
ICI = os.path.dirname(os.path.abspath(__file__))
FONTE = os.path.join(ICI, '..', '..', 'polices')
al = random.Random(7)

def neuf():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'
    s.world = bpy.data.worlds.new('m'); s.world.use_nodes = True
    return s

def lin(h):  # '#rrggbb' → couleur linéaire
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(((v / 12.92) if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in c) + (1,)

def M(couleur, rug=.5, metal=0, lum=0, verre=False, vernis=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(couleur); b.inputs['Roughness'].default_value = rug; b.inputs['Metallic'].default_value = metal
    if vernis: b.inputs['Coat Weight'].default_value = vernis
    if lum: b.inputs['Emission Color'].default_value = lin(couleur); b.inputs['Emission Strength'].default_value = lum
    if verre: b.inputs['Transmission Weight'].default_value = 1; b.inputs['IOR'].default_value = 1.45
    return m

def photo(depot, nom, echelle=1, teinte=None, melange=.0, rug=None, relief=1, tourne=0, clair=1):
    """Matière photo, posée en mètres (projection par boîte)."""
    d = None
    for r in ('1k', '2k'):
        p = f'{PH}/{depot}/{nom}/{r}'
        if os.path.isdir(p): d = p; break
    f = lambda k: next((os.path.join(d, x) for x in sorted(os.listdir(d)) if k in x), None)
    m = bpy.data.materials.new(nom); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; b = N['Principled BSDF']
    tc = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / echelle,) * 3; mp.inputs['Rotation'].default_value = (0, 0, tourne)
    L.new(tc.outputs['Position'], mp.inputs['Vector'])
    def im(ch, couleur):
        n = N.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(ch); n.projection = 'BOX'; n.projection_blend = .1
        if not couleur: n.image.colorspace_settings.name = 'Non-Color'
        L.new(mp.outputs['Vector'], n.inputs['Vector']); return n
    c = im(f('_diff') or f('_col'), True).outputs['Color']
    if clair != 1:
        g = N.new('ShaderNodeHueSaturation'); g.inputs['Value'].default_value = clair; L.new(c, g.inputs['Color']); c = g.outputs['Color']
    if teinte:
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY' if melange == 0 else 'MIX'; x.inputs['Factor'].default_value = 1 if melange == 0 else melange
        L.new(c, x.inputs['A']); x.inputs['B'].default_value = lin(teinte); c = x.outputs['Result']
    L.new(c, b.inputs['Base Color'])
    if rug is not None: b.inputs['Roughness'].default_value = rug
    elif f('_rough'): L.new(im(f('_rough'), False).outputs['Color'], b.inputs['Roughness'])
    if relief and f('_nor_gl'):
        # relief par la carte de hauteur, sinon par la carte des normales prise comme hauteur douce
        h = f('_disp') or f('_nor_gl'); bu = N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .35 * relief; bu.inputs['Distance'].default_value = .02
        L.new(im(h, False).outputs['Color'], bu.inputs['Height']); L.new(bu.outputs['Normal'], b.inputs['Normal'])
    return m

def _fin(o, mat, arrondi=0, lisse=True):
    if mat: o.data.materials.append(mat)
    if arrondi:
        bv = o.modifiers.new('b', 'BEVEL'); bv.width = arrondi; bv.segments = 3; bv.limit_method = 'ANGLE'
    if lisse:
        for p in o.data.polygons: p.use_smooth = True
        o.modifiers.new('n', 'WEIGHTED_NORMAL')
    return o

def boite(x, y, z, l, p, h, mat, arrondi=.006, rz=0):
    """Boîte : centre au sol (x, y), base à z, largeur, profondeur, hauteur."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + h / 2), rotation=(0, 0, rz)); o = bpy.context.object; o.scale = (l, p, h)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); return _fin(o, mat, min(arrondi, l / 3, p / 3, h / 3))

def cyl(x, y, z, r, h, mat, r2=None, arrondi=.003, n=48, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(vertices=n, radius1=r, radius2=r if r2 is None else r2, depth=h, location=(x, y, z + h / 2), rotation=rot); return _fin(bpy.context.object, mat, arrondi)

def boule(x, y, z, r, mat, e=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=r, location=(x, y, z)); o = bpy.context.object; o.scale = e; return _fin(o, mat)

def tour(x, y, z, profil, mat, n=48):
    """Objet tourné : profil = [(rayon, hauteur)…]."""
    v = []; f = []
    for i in range(n):
        a = i / n * math.tau
        for r, h in profil: v.append((math.cos(a) * r, math.sin(a) * r, h))
    k = len(profil)
    for i in range(n):
        for j in range(k - 1): a, b = i * k + j, ((i + 1) % n) * k + j; f.append((a, b, b + 1, a + 1))
    me = bpy.data.meshes.new('t'); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new('t', me); bpy.context.collection.objects.link(o); o.location = (x, y, z)
    return _fin(o, mat)

def tube(pts, r, mat):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 5; s = c.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1)
    for b, p in zip(s.bezier_points, pts): b.co = p; b.handle_left_type = b.handle_right_type = 'AUTO'
    o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); c.materials.append(mat); return o

def texte(t, x, y, z, taille, mat, rx=math.pi / 2, rz=0, police='fredoka', centre=True, ep=.001):
    c = bpy.data.curves.new('x', 'FONT'); c.body = t; c.size = taille; c.extrude = ep; c.align_x = 'CENTER' if centre else 'LEFT'
    p = os.path.join(ICI, 'polices', police + '.ttf')
    if os.path.exists(p): c.font = bpy.data.fonts.load(p, check_existing=True)
    o = bpy.data.objects.new('x', c); bpy.context.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (rx, 0, rz); c.materials.append(mat); return o

def objet(depot, nom, x, y, z=0, rz=0, taille=None, garde=None, e=1):
    """Pose un objet Poly Haven au sol en (x, y). taille = hauteur voulue en mètres. garde = filtre sur le nom des morceaux."""
    d = f'{PH}/{depot}/{nom}/1k'; f = next(x for x in os.listdir(d) if x.endswith('.gltf')); avant = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(d, f)); os_ = [o for o in bpy.data.objects if o not in avant]
    if garde:
        for o in [o for o in os_ if o.type == 'MESH' and not garde(o.name)]: os_.remove(o); bpy.data.objects.remove(o)
    bpy.context.view_layer.update(); P = [o.matrix_world @ Vector(c) for o in os_ if o.type == 'MESH' for c in o.bound_box]
    mn = Vector([min(p[i] for p in P) for i in range(3)]); mx = Vector([max(p[i] for p in P) for i in range(3)]); k = (taille / (mx.z - mn.z)) if taille else e
    g = bpy.data.objects.new(nom, None); bpy.context.collection.objects.link(g); g['pos'] = (x, y, z)
    from mathutils import Matrix
    T = Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(k, 4) @ Matrix.Translation((-(mn.x + mx.x) / 2, -(mn.y + mx.y) / 2, -mn.z))
    for o in os_:
        if o.parent is None: o.matrix_world = T @ o.matrix_world; o.parent = g
    return g

def lampe(x, y, z, force, couleur='#ffd9a8', r=.08):
    l = bpy.data.lights.new('l', 'POINT'); l.energy = force; l.color = lin(couleur)[:3]; l.shadow_soft_size = r; o = bpy.data.objects.new('l', l); o.location = (x, y, z); bpy.context.collection.objects.link(o); return o

def panneau(x, y, z, l, h, force, couleur='#ffffff', vers=(0, 0, 1)):
    a = bpy.data.lights.new('a', 'AREA'); a.shape = 'RECTANGLE'; a.size = l; a.size_y = h; a.energy = force; a.color = lin(couleur)[:3]; o = bpy.data.objects.new('a', a); o.location = (x, y, z)
    o.rotation_euler = (Vector(vers) - Vector((x, y, z))).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; bpy.context.collection.objects.link(o); return o

def soleil(dx, dy, dz, force=4, couleur='#ffe6c2', angle=.02):
    s = bpy.data.lights.new('s', 'SUN'); s.energy = force; s.color = lin(couleur)[:3]; s.angle = angle; o = bpy.data.objects.new('s', s); o.rotation_euler = Vector((dx, dy, dz)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); return o

def ciel(couleur='#cfe4f7', force=1):
    b = bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value = lin(couleur); b.inputs[1].default_value = force

def tasse(x, y, z, mat, s=1, soucoupe=True, cafe=None):
    if soucoupe: tour(x, y, z, [(0, .004), (.03 * s, .002), (.062 * s, .012 * s), (.064 * s, .015 * s), (.03 * s, .007 * s), (0, .007 * s)], mat); z += .007 * s
    tour(x, y, z, [(0, 0), (.022 * s, 0), (.026 * s, .006 * s), (.037 * s, .035 * s), (.04 * s, .058 * s), (.0375 * s, .058 * s), (.034 * s, .035 * s), (.022 * s, .008 * s), (0, .007 * s)], mat)
    if cafe: cyl(x, y, z + .045 * s, .036 * s, .002, cafe, arrondi=0)
    a = al.random() * 6; ca, sa = math.cos(a), math.sin(a); tube([(x + ca * .036 * s, y + sa * .036 * s, z + .047 * s), (x + ca * .062 * s, y + sa * .062 * s, z + .04 * s), (x + ca * .056 * s, y + sa * .056 * s, z + .02 * s), (x + ca * .03 * s, y + sa * .03 * s, z + .015 * s)], .0045 * s, mat)

def plante(x, y, pot, h=.55, terre=None, sorte='calathea_orbifolia_01', hpot=.38, rp=.19, morceau=None):
    tour(x, y, 0, [(0, 0), (rp * .72, 0), (rp * .8, .02), (rp, hpot - .03), (rp, hpot), (rp * .9, hpot), (rp * .88, hpot - .05), (0, hpot - .05)], pot)
    cyl(x, y, hpot - .05, rp * .87, .01, M('#2b1c12', .95), arrondi=0)
    m = morceau or {'calathea_orbifolia_01': '_a', 'anthurium_botany_01': '_a', 'fern_02': '_a'}[sorte]
    return objet('models-nature', sorte, x, y, hpot - .06, al.random() * 6, taille=h, garde=lambda n: m in n)

def rendre(sortie, larg=1000, haut=1600, n=96, oeil=1.2, dist=4.6, champ=39, expo=0, vue='AgX', contraste='AgX - Medium High Contrast', decal=.0, x=0):
    """La guide se tient en (0, 0), face à la caméra. L'horizon est à hauteur de ses épaules : ses pieds tombent juste sur le sol."""
    s = bpy.context.scene; c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); s.camera = o
    c.sensor_fit = 'VERTICAL'; c.sensor_height = 24; c.lens = 12 / math.tan(math.radians(champ / 2)); o.location = (x, -dist, oeil); o.rotation_euler = (math.pi / 2, 0, 0); c.shift_y = decal
    c.dof.use_dof = True; c.dof.focus_distance = dist + 1.2; c.dof.aperture_fstop = 4
    s.render.resolution_x = larg; s.render.resolution_y = haut; s.cycles.samples = n; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .03
    s.cycles.use_denoising = True; s.cycles.denoiser = 'OPENIMAGEDENOISE'; s.cycles.max_bounces = 8; s.cycles.sample_clamp_indirect = 4; s.cycles.caustics_reflective = s.cycles.caustics_refractive = False
    s.view_settings.view_transform = vue; s.view_settings.look = contraste; s.view_settings.exposure = expo
    s.render.image_settings.file_format = 'PNG'; s.render.filepath = sortie; bpy.ops.render.render(write_still=True)

def briques(a='#a5462f', b='#8a3524', joint='#cfc2b2', l=.22, h=.075, relief=1, axe='x', carreau=False):
    """Mur de briques (ou carrelage) calculé, en mètres."""
    m = bpy.data.materials.new('briques'); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; p = N['Principled BSDF']
    g = N.new('ShaderNodeNewGeometry'); s = N.new('ShaderNodeSeparateXYZ'); c = N.new('ShaderNodeCombineXYZ'); L.new(g.outputs['Position'], s.inputs[0])
    L.new(s.outputs['X' if axe == 'x' else 'Y'], c.inputs['X']); L.new(s.outputs['Y' if axe == 'sol' else 'Z'], c.inputs['Y'])
    if axe == 'sol': L.new(s.outputs['X'], c.inputs['X'])
    t = N.new('ShaderNodeTexBrick'); L.new(c.outputs[0], t.inputs['Vector']); t.inputs['Scale'].default_value = 1; t.inputs['Brick Width'].default_value = l; t.inputs['Row Height'].default_value = h; t.inputs['Mortar Size'].default_value = .0045 if not carreau else .003; t.inputs['Mortar Smooth'].default_value = .3
    t.offset = 0 if carreau else .5; t.inputs['Color1'].default_value = lin(a); t.inputs['Color2'].default_value = lin(b); t.inputs['Mortar'].default_value = lin(joint)
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 28; n.inputs['Detail'].default_value = 6; L.new(g.outputs['Position'], n.inputs['Vector'])
    x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'OVERLAY'; x.inputs['Factor'].default_value = .45 if not carreau else .08; L.new(t.outputs['Color'], x.inputs['A']); L.new(n.outputs['Color'], x.inputs['B']); L.new(x.outputs['Result'], p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = .88 if not carreau else .22
    bu = N.new('ShaderNodeBump'); bu.invert = True; bu.inputs['Strength'].default_value = .7 * relief; bu.inputs['Distance'].default_value = .008; L.new(t.outputs['Fac'], bu.inputs['Height']); L.new(bu.outputs['Normal'], p.inputs['Normal']); return m

def grand_ciel(haut=38, tour_=-130, force=.12, nuages=True):
    """Ciel de jour avec de petits nuages ; le soleil vient de derrière la caméra."""
    N = bpy.context.scene.world.node_tree.nodes; L = bpy.context.scene.world.node_tree.links; bg = N['Background']; tc = N.new('ShaderNodeTexCoord'); s = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], s.inputs[0])
    r = N.new('ShaderNodeValToRGB'); L.new(s.outputs['Z'], r.inputs[0]); e = r.color_ramp.elements; e[0].position = 0; e[0].color = lin('#dcefff'); e[1].position = .55; e[1].color = lin('#3f8fe0')
    mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (2.2, 2.2, 6); L.new(tc.outputs['Generated'], mp.inputs[0]); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.6; n.inputs['Detail'].default_value = 9; n.inputs['Roughness'].default_value = .56; L.new(mp.outputs[0], n.inputs['Vector'])
    q = N.new('ShaderNodeValToRGB'); q.color_ramp.elements[0].position = .52; q.color_ramp.elements[1].position = .68; L.new(n.outputs['Fac'], q.inputs[0]); x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; L.new(q.outputs['Color'], x.inputs['Factor']); L.new(r.outputs['Color'], x.inputs['A']); x.inputs['B'].default_value = (1, 1, 1, 1); L.new(x.outputs['Result'], bg.inputs[0]); bg.inputs[1].default_value = force * 8

def copie(g, x, y, z=0, rz=0, e=1):
    """Copie d'un objet posé (instance : ne prend pas de mémoire)."""
    from mathutils import Matrix
    T = Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(e, 4) @ g.matrix_world.inverted() @ Matrix.Translation(-Vector(g['pos'])) if 'pos' in g else Matrix.Translation((x, y, z)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(e, 4)
    for o in list(g.children_recursive):
        if o.type != 'MESH': continue
        c = bpy.data.objects.new('i', o.data); bpy.context.collection.objects.link(c); c.matrix_world = T @ o.matrix_world

# ---------- Petits ensembles qui resservent d'un lieu à l'autre ----------
def ecran(x, y, z, l, h, fond='#10263c', rz=0, lum=1, textes=(), pied=True, cadre='#17181c', taille=.045):
    """Écran allumé. textes = [(texte, dx de -.5 à .5, dz de 0 à 1, couleur)…]. z = bas de la dalle."""
    ca, sa = math.cos(rz), math.sin(rz); P = lambda dx, dy: (x + dx * ca - dy * sa, y + dx * sa + dy * ca); n = M(cadre, .35)
    boite(x, y, z - .012, l + .03, .035, h + .03, n, .008, rz); a = P(0, -.0185); boite(a[0], a[1], z, l, .003, h, M(fond, .4, lum=lum), 0, rz)
    for t, dx, dz, c in textes: a = P(dx * l, -.022); texte(t, a[0], a[1], z + dz * h, taille, M(c, .5, lum=1.6), rz=rz, centre=False, ep=0)
    if pied: a = P(0, .03); boite(a[0], a[1], z - .15, .05, .03, .2, n, .004, rz); boite(a[0], a[1], z - .165, .26, .17, .014, n, .005, rz)

def clavier(x, y, z, rz=0, c='#e9ebee'):
    boite(x, y, z, .4, .13, .014, M(c, .5), .004, rz); ca, sa = math.cos(rz), math.sin(rz); t = M('#ffffff' if c != '#e9ebee' else '#cfd3d8', .6)
    for i in range(12):
        for j in range(4): dx = -.176 + i * .032; dy = -.045 + j * .03; boite(x + dx * ca - dy * sa, y + dx * sa + dy * ca, z + .014, .026, .024, .006, t, .002, rz)

def livres(x0, x1, y, z, h=.24, cou=('#c8553d', '#2f5d8a', '#e8b84a', '#3f8a6a', '#7a4a9a', '#f0ece2', '#26364a', '#d98a5a')):
    x = x0
    while x < x1 - .02:
        w = al.uniform(.018, .042); k = h * al.uniform(.72, 1); boite(x + w / 2, y, z, w * .94, .16 * al.uniform(.85, 1.05), k, M(cou[al.randrange(len(cou))], .7), .003); al.random() < .5 and boite(x + w / 2, y - .086, z + k * .7, w * .7, .004, k * .1, M('#f3e6c4', .6), 0); x += w

def cadre(x, y, z, l, h, fond, formes=(), bord='#2a2320'):
    """Tableau au mur : formes = [(sorte, dx, dz, taille, couleur)…]."""
    boite(x, y, z, l, .03, h, M(bord, .4), .004); boite(x, y - .014, z + .025, l - .05, .006, h - .05, M(fond, .8), 0)
    for i, (s, dx, dz, t, c) in enumerate(formes):
        a, b = x + dx * l, z + dz * h; e = y - .018 - i * .0012
        if s == 'rond': cyl(a, e, b - .0005, t, .001, M(c, .8), arrondi=0, rot=(math.pi / 2, 0, 0))
        elif s == 'texte': pass
        else: boite(a, e, b, t[0], .001, t[1], M(c, .8), 0)

def vue(x, y, z, l, h, cadre_='#ffffff', n=(2, 2), force=2.2, sorte='collines', haut_c='#8fc7f2', bas_c='#e6f4fd'):
    """Fenêtre qui donne sur le dehors (paysage lumineux)."""
    m = M('#ffffff', 1); N = m.node_tree.nodes; L = m.node_tree.links; g = N.new('ShaderNodeNewGeometry'); s = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], s.inputs[0]); r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = z; r.inputs[2].default_value = z + h; L.new(s.outputs['Z'], r.inputs[0])
    q = N.new('ShaderNodeValToRGB'); q.color_ramp.elements[0].color = lin(bas_c); q.color_ramp.elements[1].color = lin(haut_c); L.new(r.outputs[0], q.inputs[0]); L.new(q.outputs[0], N['Principled BSDF'].inputs['Emission Color']); N['Principled BSDF'].inputs['Emission Strength'].default_value = force; N['Principled BSDF'].inputs['Base Color'].default_value = (0, 0, 0, 1)
    boite(x, y, z, l, .01, h, m, 0); e = y - .008; lu = force * .5
    if sorte == 'collines':
        for i, (dx, r_, c) in enumerate(((-.3, .55, '#9cc98a'), (.35, .62, '#7fb870'), (0, .5, '#5fa257'))): d = min(l, h * 1.4) * r_; o = cyl(x + dx * l, e - i * .001, z - d * .72, d, .001, M(c, 1, lum=lu * .6), arrondi=0, rot=(math.pi / 2, 0, 0)); decoupe(o, x, z, l, h)
    if sorte == 'ville':
        a = x - l / 2; i = 0
        while a < x + l / 2 - .02:
            w = min(l * al.uniform(.08, .17), x + l / 2 - a); k = h * al.uniform(.25, .72); boite(a + w / 2, e, z, w * .97, .002, k, M(['#7f9bb8', '#93adc6', '#6d89a6', '#a9bfd3'][i % 4], 1, lum=lu * .55), 0)
            for u in range(int(w / .05)):
                for v in range(int(k / .07)): al.random() < .6 and boite(a + .03 + u * .05, e - .002, z + .03 + v * .07, .022, .001, .032, M('#fff3cf', 1, lum=lu * .9), 0)
            a += w; i += 1
    if sorte == 'mer': boite(x, e, z, l, .002, h * .42, M('#2f9bc4', .4, lum=lu * .55), 0); boite(x, e - .002, z, l, .002, h * .1, M('#f0dcae', .9, lum=lu * .7), 0)
    b = M(cadre_, .4)
    for s_ in (-1, 1): boite(x + s_ * (l / 2 + .03), y - .03, z - .06, .07, .09, h + .12, b, .008)
    for zz in (z - .06, z + h): boite(x, y - .03, zz, l + .06, .09, .07, b, .008)
    for i in range(1, n[0]): boite(x - l / 2 + i * l / n[0], y - .035, z, .03, .05, h, b, .004)
    for j in range(1, n[1]): boite(x, y - .035, z + j * h / n[1] - .015, l, .05, .03, b, .004)

def decoupe(o, x, z, l, h):
    """Garde seulement ce qui tient dans la fenêtre."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, o.location.y, z + h / 2)); c = bpy.context.object; c.scale = (l, 1, h); c.hide_render = True; c.display_type = 'WIRE'; b = o.modifiers.new('d', 'BOOLEAN'); b.operation = 'INTERSECT'; b.object = c; b.solver = 'EXACT'

def rideau(x, y, z, l, h, c, plis=7):
    m = M(c, .95); v = []; f = []; n = plis * 8
    for i in range(n + 1): t = i / n; dy = math.sin(t * plis * math.tau) * .035; v += [(x - l / 2 + t * l, y + dy, z), (x - l / 2 + t * l, y + dy * .7, z + h)]
    for i in range(n): f.append((2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1))
    me = bpy.data.meshes.new('r'); me.from_pydata(v, [], f); o = bpy.data.objects.new('r', me); bpy.context.collection.objects.link(o); _fin(o, m); o.modifiers.new('s', 'SOLIDIFY').thickness = .008; return o

def tapis(x, y, l, p, c, bord=None, rond=False):
    if rond: cyl(x, y, 0, l / 2, .012, M(c, .98)); bord and cyl(x, y, 0, l / 2 + .05, .008, M(bord, .98)); return
    boite(x, y, 0, l, p, .012, M(c, .98), .004); bord and boite(x, y, 0, l + .1, p + .1, .008, M(bord, .98), .004)

def suspension(x, y, z, c='#b8402a', force=16, haut=3.3, r=.17, chaud='#ffd9ae'):
    n = M('#1d1c1f', .4); tube([(x, y, haut), (x, y, z + .2)], .006, n); tour(x, y, z, [(r, 0), (r * .97, .03), (r * .6, .13), (.035, .19), (.03, .23), (0, .23)], M(c, .35, vernis=.5)); boule(x, y, z + .04, .045, M('#ffe2b8', .3, lum=12)); lampe(x, y, z - .06, force, chaud, .06)

def spots(xs, y, z=3.3, force=20, couleur='#fff4e6'):
    for x in xs: tour(x, y, z - .12, [(0, 0), (.055, 0), (.06, .12), (0, .12)], M('#ffffff', .4)); boule(x, y, z - .12, .034, M('#fff7ea', .3, lum=16)); lampe(x, y, z - .25, force, couleur, .05)

def neon(t, x, y, z, taille, c, lum=5, police='fredoka'):
    texte(t, x, y, z, taille, M(c, .4, lum=lum), ep=.012, police=police); lampe(x, y - .35, z + taille * .3, 8, c, .25)

def ballon(x, y, z, c, r=.14, fil=.7):
    boule(x, y, z, r, M(c, .12, vernis=1), (1, 1, 1.18)); cyl(x, y, z - r * 1.24, .014, .03, M(c, .3), .006); fil and tube([(x, y, z - r * 1.22), (x + .02, y, z - r * 1.2 - fil * .5), (x - .01, y, z - r * 1.2 - fil)], .0022, M('#f5f0ea', .8))

def bureau_(x, y, l=1.3, p=.62, h=.74, bois=None, pieds='#2a2c30', rz=0):
    b = bois or M('#d9b98c', .45); ca, sa = math.cos(rz), math.sin(rz); boite(x, y, h - .035, l, p, .035, b, .006, rz); n = M(pieds, .4)
    for dx in (-l / 2 + .06, l / 2 - .06):
        for dy in (-p / 2 + .06, p / 2 - .06): boite(x + dx * ca - dy * sa, y + dx * sa + dy * ca, 0, .045, .045, h - .035, n, .004, rz)

def micro(x, y, z, h=.3, socle=True, c='#1a1b1f'):
    n = M(c, .35, .4); socle and cyl(x, y, z, .07, .015, n); tube([(x, y, z), (x, y, z + h * .7), (x + .03, y - .02, z + h * .9)], .007, n); cyl(x + .04, y - .03, z + h * .82, .028, .1, n, rot=(.5, 0, 0)); boule(x + .04, y - .055, z + h * .82 + .1, .036, M('#8f949b', .5, .8))

def carton(x, y, z, l, p, h, rz=0, c='#c99b62'):
    boite(x, y, z, l, p, h, M(c, .85), .004, rz); boite(x, y, z + .001, .05, p + .003, h + .001, M('#e6cfa4', .4), 0, rz); ca, sa = math.cos(rz), math.sin(rz); dx, dy = l * .25, -p / 2 - .002; boite(x + dx * ca - dy * sa, y + dx * sa + dy * ca, z + h * .45, l * .28, .002, h * .3, M('#ffffff', .6), 0, rz)

def voiture(x, y, c, rz=0, e=1):
    """Petite citadine, avant vers -x. Longueur 3,8 m."""
    g = []; avant = set(bpy.data.objects); m = M(c, .22, vernis=1); v = M('#18222b', .04, vernis=1); n = M('#17181b', .6); ch = M('#d6dade', .15, 1)
    def profil(P, l, mat, b):
        me = bpy.data.meshes.new('p'); k = len(P); me.from_pydata([(a, -l / 2, z) for a, z in P] + [(a, l / 2, z) for a, z in P], [], [tuple(range(k)), tuple(range(2 * k - 1, k - 1, -1))] + [(i, i + k, (i + 1) % k + k, (i + 1) % k) for i in range(k)]); o = bpy.data.objects.new('p', me); bpy.context.collection.objects.link(o); import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return _fin(o, mat, b)
    profil([(-1.88, .32), (-1.9, .62), (-1.72, .8), (-.95, .93), (1.55, .96), (1.84, .86), (1.88, .32)], 1.68, m, .09); profil([(-1.02, .9), (-.42, 1.4), (-.1, 1.47), (1.0, 1.45), (1.42, 1.3), (1.62, .92)], 1.44, v, .08); profil([(-.44, 1.42), (-.1, 1.5), (1.0, 1.48), (1.4, 1.35), (1.36, 1.31), (1.0, 1.43), (-.1, 1.45), (-.42, 1.38)], 1.46, m, .02)
    for s in (-1, 1):
        for a in (.35, 1.36): profil([(a - .04, .9), (a - .06, 1.44), (a + .03, 1.44), (a + .05, .9)], .02, m, .004).location.y = s * .725
        for a in (-1.2, 1.18): cyl(a, s * .76, .22, .33, .2, n, rot=(math.pi / 2, 0, 0), arrondi=.03); cyl(a, s * .868, .315, .21, .012, ch, rot=(math.pi / 2, 0, 0)); [boite(a + math.cos(k * 1.257) * .11, s * .876, .315 + math.sin(k * 1.257) * .11 - .02, .035, .006, .04, n, 0) for k in range(5)]; cyl(a, s * .8, .16, .39, .1, n, rot=(math.pi / 2, 0, 0))
        boite(.2, s * .846, .72, .16, .02, .025, ch, .004); boite(-.62, s * .92, .95, .1, .16, .11, m, .03); boite(-1.86, s * .56, .62, .1, .34, .14, M('#f4f8fb', .05, lum=.4, vernis=1), .04); boite(1.85, s * .6, .68, .07, .28, .12, M('#c8202a', .15, vernis=1), .03)
    boite(-1.89, 0, .42, .05, .9, .14, n, .02); boite(-1.91, 0, .47, .02, .44, .09, M('#ffffff', .5), .004)
    from mathutils import Matrix
    bpy.context.view_layer.update(); T = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(e, 4)
    for o in [o for o in bpy.data.objects if o not in avant]: o.matrix_world = T @ o.matrix_world

def lattes(x, y, z, l, h, mat, pas=.09, w=.055, p=.03):
    for i in range(int(l / pas)): boite(x - l / 2 + pas / 2 + i * pas, y, z, w, p, h, mat, .005)

def jour(force=110, c='#ffffff', d=55, amb=.35):
    """Lumière de jour habituelle : une grande fenêtre à gauche hors champ, une plus douce de face."""
    panneau(-2.7, -1.8, 2.2, 2.2, 2.2, force, c, (.2, 1.2, .9)); panneau(2.5, -3, 2.8, 2, 1.5, d, '#ffffff', (0, 1.2, .8)); ciel('#ffffff', amb)

def coussin(x, y, z, mat, rz=0, t=.36):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + t * .48), rotation=(-.18, 0, rz)); o = bpy.context.object; o.scale = (t * 1.12, .2, t * 1.12); m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 4
    bv = o.modifiers.new('b', 'BEVEL'); bv.width = .05; bv.segments = 2; o.modifiers.move(1, 0); return _fin(o, mat)
