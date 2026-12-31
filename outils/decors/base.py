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
