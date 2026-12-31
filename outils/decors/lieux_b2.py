# Ville B2, Brightwell.
from lieux import *
from base import _fin
from lieux_b1 import horloge, E_

def cinema():
    sol = photo(S_, 'granite_tile', 1.6, teinte='#5a1f36', melange=.7, rug=.2, relief=0); mur = photo(C_, 'clay_plaster', 2.6, teinte='#8a2646', melange=.9, rug=.85, relief=.3); piece(sol, mur, fond=3.0, plafond='#3a1424', plinthe='#dcae52'); or_ = M('#dcae52', .22, 1); rouge = M('#c1203e', .4, vernis=.3); blanc = M('#fff8ee', .4); noir = M('#1a1418', .4)
    # Enseigne à ampoules
    boite(0, 2.9, 2.12, 2.1, .14, .6, noir, .02); boite(0, 2.82, 2.17, 1.92, .02, .5, M('#fff1d6', .5, lum=1.1), .004); texte('CINEMA', 0, 2.8, 2.27, .38, M('#a3163a', .5), ep=.004)
    for i in range(22): boule(-1.02 + i * .0971, 2.82, 2.7, .02, M('#ffe2a0', .3, lum=22)); boule(-1.02 + i * .0971, 2.82, 2.135, .02, M('#ffe2a0', .3, lum=22))
    [lampe(x, 2.6, 2.45, 7, '#ffd79a', .3) for x in (-.7, 0, .7)]
    # Affiches éclairées
    def affiche(x, f, t, formes):
        cadre(x, 2.97, 1.02, .66, .98, f, formes, '#dcae52'); texte(t, x, 2.945, 1.12, .11, M('#ffffff', .5, lum=.8)); lampe(x, 2.7, 2.05, 3, '#ffe6bd', .1)
    affiche(-.98, '#152a52', 'ALIEN MOON', (('rond', .12, .62, .2, '#f4e6b0'), ('rond', .2, .66, .17, '#152a52'), ('boite', 0, .3, (.6, .05), '#2f6f8f'))); affiche(.98, '#d9574a', 'LOVE IN YORK', (('rond', -.12, .62, .13, '#ffd1c4'), ('rond', .12, .62, .13, '#ffe9b8'), ('boite', 0, .3, (.6, .05), '#8a2a3a')))
    # Comptoir, machine à pop-corn
    boite(-1.15, 1.75, 0, 1.1, .6, 1.0, rouge, .02); boite(-1.15, 1.72, 1.0, 1.18, .72, .045, blanc, .008); [boite(-1.6 + i * .15, 1.44, .08, .07, .014, .84, blanc if i % 2 else rouge, 0) for i in range(8)]
    px, py = -.98, 1.78; boite(px, py, 1.045, .42, .38, .12, rouge, .012); boite(px, py, 1.165, .38, .34, .46, M('#f4fbff', .02, verre=True), .003); boite(px, py, 1.625, .44, .4, .1, rouge, .012); [boite(px + a * .195, py + b * .175, 1.165, .018, .018, .46, or_, .002) for a in (-1, 1) for b in (-1, 1)]; pc = [M('#fff3cf', .8), M('#ffe39a', .8)]
    for i in range(230): r = al.random(); boule(px + al.uniform(-.165, .165), py + al.uniform(-.14, .14), 1.18 + r * r * .2, al.uniform(.012, .019), pc[i % 2], (1, .9, .85))
    lampe(px, py - .02, 1.55, 2.2, '#ffd79a', .04); texte('POPCORN', px, py - .203, 1.645, .07, M('#fff8ee', .4, lum=1.2))
    for i in range(2): x = -.62 - i * .0; tour(-.7, 1.56 + i * .24, 1.045, [(0, 0), (.045, 0), (.065, .17), (.06, .17), (.0, .16)], blanc); [boule(-.7 + al.uniform(-.045, .045), 1.56 + i * .24 + al.uniform(-.045, .045), 1.215 + al.uniform(0, .035), .016, pc[k % 2]) for k in range(16)]
    # Poteaux et cordon, tapis
    P = [(.82, .7), (1.05, 1.5), (1.25, 2.3)]
    for x, y in P: cyl(x, y, 0, .13, .025, or_); cyl(x, y, .02, .02, .9, or_); boule(x, y, .95, .038, or_)
    for (a, b), (c, d) in zip(P, P[1:]): tube([(a, b, .86), ((a + c) / 2, (b + d) / 2, .66), (c, d, .86)], .02, M('#a3163a', .8))
    boite(0, .4, 0, 1.35, 6, .012, M('#a3163a', .98), .004); plante(1.18, 2.72, or_, .6, sorte='anthurium_botany_01', hpot=.38, rp=.15); spots((-.8, .8), 1.0, force=14, couleur='#ffe0b8'); jour(80, '#fff0e2', 55, .25); return dict(expo=.45)

def series():
    sol = photo(B_, 'diagonal_parquet', 1.6, clair=.85, rug=.35, relief=.3); mur = photo(C_, 'clay_plaster', 2.6, teinte='#5a3a94', melange=.9, rug=.9, relief=.3); piece(sol, mur, plafond='#2c1e4c', plinthe='#7a5ab8'); noir = M('#17141f', .35, vernis=.3); bois = photo(B_, 'american_walnut_veneer', 1.1, clair=1.4, relief=.2)
    # Grande télé, bandeau lumineux derrière
    boite(0, 2.64, 1.22, 1.86, .05, 1.06, noir, .012); boite(0, 2.612, 1.25, 1.8, .004, 1.0, M('#101d4a', .3, lum=.9), 0); v = M('#c08bff', .4, lum=6)
    for a in ((0, 2.67, 2.29, 1.84, .02), (0, 2.67, 1.19, 1.84, .02)): boite(a[0], a[1], a[2], a[3], .02, a[4], v, 0)
    [boite(s * .94, 2.67, 1.22, .02, .02, 1.06, v, 0) for s in (-1, 1)]; [lampe(s * 1.05, 2.4, 1.75, 9, '#b07aff', .3) for s in (-1, 1)]
    texte('SEASON 2', -.82, 2.606, 2.06, .1, M('#ffffff', .4, lum=1.6), centre=False, ep=0); texte('Episode 5', -.82, 2.606, 1.95, .07, M('#c9b8ff', .4, lum=1.4), centre=False, ep=0)
    for i in range(4): boite(-.64 + i * .43, 2.606, 1.36, .38, .003, .3, M(['#e2557a', '#2f9ac4', '#f2a03a', '#3fae7c'][i], .4, lum=.9), 0); cyl(-.64 + i * .43, 2.603, 1.5, .045, .002, M('#ffffff', .4, lum=1.4), rot=(math.pi / 2, 0, 0), arrondi=0)
    boite(0, 2.42, 0, 2.6, .42, .46, bois, .01); lattes(0, 2.2, .05, 2.5, .36, M('#8a6242', .5), .06, .035, .02); objet(E_, 'gaming_console', -.72, 2.36, .46, .2, taille=.09); livres(.55, 1.1, 2.42, .46, .2)
    # Fauteuils, table basse, pop-corn
    objet(F, 'modern_arm_chair_01', 1.12, 1.35, rz=-.6, taille=.86); objet(F, 'Ottoman_01', -1.0, 1.25, taille=.42); cx, cy = -.95, 1.2; tour(cx, cy, .42, [(0, 0), (.08, 0), (.13, .12), (.122, .12), (0, .1)], M('#e2557a', .5)); [boule(cx + al.uniform(-.09, .09), cy + al.uniform(-.09, .09), .53 + al.uniform(0, .05), .018, M(['#fff3cf', '#ffe39a'][k % 2], .8)) for k in range(46)]
    cadre(-1.2, 2.68, 1.5, .36, .52, '#e2557a', (('rond', 0, .6, .1, '#ffe2a0'),)); cadre(1.22, 2.68, 1.5, .36, .52, '#2f9ac4', (('boite', 0, .2, (.24, .2), '#0f2f5a'),))
    tapis(0, .5, 1.9, 1.6, '#e9dcf7', '#9b51e0'); boule(-1.2, .72, .2, .2, M('#fff1d6', .5, lum=1.6), (1, 1, 1)); lampe(-1.2, .72, .5, 8, '#ffd9a8', .2); neon('ONE MORE EPISODE', 0, 2.66, 2.52, .15, '#ff8ad0', 5); jour(62, '#f2eaff', 50, .22); return dict(expo=.45)

def debat():
    sol = photo(B_, 'brown_planks_07', 1.1, clair=1.1, rug=.45, relief=.2) if False else photo(B_, 'diagonal_parquet', 1.5, clair=1.0, rug=.4, relief=.3); mur = briques('#b06a48', '#96563a', '#d6c2ac'); piece(sol, mur, fond=2.9, plinthe='#3b2418'); bois = photo(B_, 'american_walnut_veneer', 1.1, clair=1.4, relief=.2); noir = M('#1c1a1b', .4); creme = M('#fff3e2', .45)
    neon('TALK', -.52, 2.84, 2.05, .34, '#ffb26b', 6); neon('FREELY', .46, 2.84, 2.05, .26, '#8fe0ff', 5)
    # Deux bulles au mur
    for x, c, k in ((-.95, '#f0803a', 1), (.98, '#2f9ac4', -1)): boite(x, 2.86, 1.35, .62, .03, .42, M(c, .5), .012); o = boite(x + k * .16, 2.858, 1.26, .14, .024, .14, M(c, .5), .004); o.rotation_euler = (0, .78, 0); [boite(x, 2.84, 1.62 - i * .1, .42 - .1 * (i % 2), .004, .035, creme, 0) for i in range(3)]
    boite(0, 2.72, 0, 2.6, .3, .95, bois, .01); [boite(-.98 + i * .65, 2.56, .06, .58, .02, .82, M('#4a2c1c', .6), 0) for i in range(4)]; [livres(-1.24 + i * .65, -.72 + i * .65, 2.58, .1 + k * .42, .27) for i in range(4) for k in range(2)]; [boite(0, 2.62, z, 2.5, .2, .025, bois, .003) for z in (.09, .5)]
    # Tables rondes et chaises qui se font face
    for s in (-1, 1): objet(F, 'round_wooden_table_01', s * 1.22, 1.25, taille=.72); tasse(s * .98, 1.1, .72, [creme, None, M('#f0803a', .3, vernis=.4)][s + 1], 1.2, cafe=M('#3a1d0e', .15)); objet(F, 'dining_chair_02', s * 1.12, 2.02, rz=-s * .15, taille=.98)
    micro(-1.12, 1.2, .72, .24); boite(1.14, 1.3, .72, .24, .17, .012, M('#ffffff', .7), .002, .3)
    for x in (-.95, 0, .95): suspension(x, 1.4, 2.5, ['#f0803a', '#fff3e2', '#2f9ac4'][round(x / .95) + 1], 18)
    plante(1.3, .55, M('#2e2a2c', .5), .62, sorte='anthurium_botany_01', hpot=.38, rp=.15); tapis(0, .1, 1.7, 1.4, '#8f3f2a', '#f3e0c4'); jour(85, '#fff2e2', 55, .28); return dict(expo=.35)

def actus():
    sol = photo(C_, 'concrete_floor_02', 2.4, clair=1.9, rug=.45, relief=.1, teinte='#c4cbd6', melange=.6); mur = M('#e6edf8', .85); piece(sol, mur, fond=3.0, plinthe='#ffffff'); bleu = M('#2f66c4', .45, vernis=.2); bois = photo(B_, 'ash_veneer', 1.2, relief=.2); papier = M('#f7f4ec', .85); encre = M('#23262c', .8); gris = M('#8d939c', .8)
    boite(0, 2.98, 2.25, 6, .03, .5, bleu, 0); texte('THE DAILY NEWS', 0, 2.955, 2.41, .26, M('#ffffff', .4, lum=1.3), police='fredoka', ep=.006)
    # Unes affichées
    def une(x, y, z, l, h, t, c, rx=None):
        boite(x, y, z, l, .008, h, papier, 0); e = y - .006; texte(t, x, e, z + h * .84, h * .115, encre, ep=0); boite(x, e, z + h * .8, l * .9, .001, .004, encre, 0); boite(x - l * .14, e, z + h * .34, l * .58, .001, h * .4, M(c, .7), 0); [boite(x + l * .32, e, z + h * (.7 - k * .055), l * .24, .001, h * .02, gris, 0) for k in range(7)]; [boite(x + (k % 3 - 1) * l * .31, e, z + h * (.27 - (k // 3) * .05), l * .27, .001, h * .02, gris, 0) for k in range(15)]
    for i, (x, t, c) in enumerate(((-1.02, 'STORM!', '#5b8fc4'), (-.46, 'WE WON', '#5aa36a'), (.12, 'NEW BRIDGE', '#d98a4a'), (.72, 'ELECTION', '#c4576a'), (1.3, 'SPACE', '#4a4a8a'))): une(x, 2.98, 1.42, .5, .68, t, c)
    # Bureaux
    boite(0, 2.05, .7, 3.4, .72, .04, bois, .008); [boite(x, 2.05, 0, .05, .6, .7, M('#ffffff', .4), .006) for x in (-1.6, 0, 1.6)]
    ecran(-.86, 2.2, .97, .54, .34, '#14386e', .1, textes=(('Front page', -.44, .8, '#ffffff'), ('18:42', -.44, .5, '#ffd36a'), ('18 min left', -.44, .22, '#9fd0ff')), taille=.045); ecran(.9, 2.2, .97, .54, .34, '#0f3f4a', -.1, textes=(('LIVE: London', -.44, .78, '#ffffff'),), taille=.042); [boite(.68 + i * .09, 2.18, 1.02, .055, .003, .05 + .035 * ((i * 3) % 5), M('#7fe0d0', .5, lum=1.4), 0) for i in range(5)]; clavier(-.86, 1.88, .74); clavier(.9, 1.88, .74)
    tasse(-.42, 1.86, .74, M('#2f66c4', .3, vernis=.5), 1.2, False); tasse(.42, 1.9, .74, papier, 1.2, False); objet(E_, 'Camera_01', .3, 2.1, .74, .3, taille=.1)
    # Piles de journaux au sol, chaise
    for x, y, n in ((-1.02, 1.0, 15), (1.05, 1.1, 22), (1.2, .62, 9)):
        for i in range(n): boite(x + al.uniform(-.012, .012), y + al.uniform(-.012, .012), i * .02, .42, .3, .019, M(['#f7f4ec', '#ece7da'][i % 2], .9), .006, al.uniform(-.05, .05))
        boite(x, y - .02, n * .02, .4, .28, .003, papier, 0); boite(x, y + .09, n * .02 + .003, .34, .05, .001, encre, 0); boite(x - .06, y - .06, n * .02 + .003, .22, .15, .001, M('#5b8fc4', .7), 0)
    spots((-.9, 0, .9), 1.5, force=16); plante(-1.3, 1.6, M('#ffffff', .4), .6, sorte='calathea_orbifolia_01', hpot=.38, rp=.15); jour(100); return dict(expo=.1)

def entretien():
    sol = photo(B_, 'diagonal_parquet', 1.6, clair=1.15, rug=.35, relief=.3); mur = photo(C_, 'clay_plaster', 2.6, teinte='#dcefe8', melange=.85, rug=.9, relief=.25); piece(sol, mur); noyer = photo(B_, 'american_walnut_veneer', 1.1, clair=1.4, relief=.2, rug=.3); vert = M('#27ae8f', .5); noir = M('#1b1d21', .4)
    vue(0, 2.69, .95, 2.0, 1.45, '#23272e', (4, 1), 2.3, 'ville'); boite(1.7, 2.66, 0, 1.1, .05, 3.3, noyer, 0); boite(-1.7, 2.66, 0, 1.1, .05, 3.3, noyer, 0); cadre(-1.27, 2.62, 1.5, .3, .4, '#fbf7ec', (('boite', 0, .7, (.18, .02), '#27ae8f'), ('boite', 0, .5, (.2, .01), '#8d939c'), ('boite', 0, .42, (.2, .01), '#8d939c'), ('rond', .2, .2, .025, '#dcae52')), '#dcae52')
    # Le bureau d'Émilie derrière elle
    boite(0, 1.85, .7, 2.1, .75, .05, noyer, .008); [boite(s * .92, 1.85, 0, .06, .68, .7, noir, .006) for s in (-1, 1)]; boite(0, 1.6, .2, 1.8, .03, .5, noyer, .004); objet(E_, 'classic_laptop', -.62, 1.95, .75, .25, taille=.24) if False else ecran(-.62, 2.0, .93, .48, .3, '#0f4a3d', .12, textes=(('Interview', -.42, .74, '#ffffff'), ('Next: you!', -.42, .36, '#ffe28a')), taille=.05)
    [boite(.55, 1.78, .75 + i * .004, .22, .3, .003, M('#ffffff', .8), 0, .08 * (i % 3)) for i in range(5)]; boite(.55, 1.86, .772, .12, .02, .001, noir, 0, .1); tube([(.72, 1.7, .757), (.78, 1.84, .757)], .005, vert); tour(.86, 2.0, .75, [(0, 0), (.04, 0), (.05, .06), (.035, .13), (.04, .15), (0, .14)], M('#ffffff', .2, vernis=.5)); objet(L_, 'desk_lamp_arm_01', .3, 2.05, .75, 2.4, taille=.46)
    objet(F, 'modern_arm_chair_01', -1.08, 1.0, rz=.7, taille=.84); objet(F, 'modern_arm_chair_01', 1.12, 1.0, rz=-.7, taille=.84); plante(-1.2, 2.15, M('#ffffff', .35), .74, sorte='anthurium_botany_01', hpot=.42, rp=.17); plante(1.2, 2.2, M('#27ae8f', .4, vernis=.3), .7, sorte='calathea_orbifolia_01', hpot=.42, rp=.17)
    tapis(0, .45, 1.9, 1.7, '#d3e8e0', '#27ae8f'); spots((-.8, 0, .8), 1.2, force=16); jour(100, amb=.32); return dict(expo=.15)

def labo():
    sol = briques('#dfe8f0', '#d0dce7', '#8fa6ba', .8, .8, .3, 'sol', True); mur = M('#d3e2ee', .7); piece(sol, mur, fond=3.0, plafond='#e8eff5', plinthe=None); bl = M('#4fc3ff', .4, lum=5); blanc = M('#f7fafc', .3, vernis=.4); noir = M('#1a1e25', .4); ch = M('#c9d2da', .2, 1); orange = M('#ff8a3d', .35, vernis=.4)
    for i in range(6): boite(-2.5 + i, 2.975, .95, .96, .03, 2.0, blanc, .01)
    boite(0, 2.96, 2.3, 6, .02, .03, bl, 0); boite(0, 2.96, .93, 6, .02, .02, bl, 0); boite(0, 2.95, 2.36, 1.75, .03, .42, M('#12263f', .4), .02); neon('TECH LAB', 0, 2.92, 2.46, .27, '#5fc8ff', 5)
    # Paillasse, écrans de code
    boite(0, 2.4, 0, 3.4, .7, .86, blanc, .012); boite(0, 2.36, .86, 3.5, .78, .04, noir, .008); [boite(-1.4 + i * .56, 2.045, .1, .52, .012, .7, M('#eaf1f6', .35), .006) for i in range(6)]; [boite(-1.4 + i * .56, 2.03, .7, .2, .018, .014, ch, .003) for i in range(6)]
    for x, l, f in ((-.84, .66, '#0d1b2e'), (.86, .5, '#10233a')):
        ecran(x, 2.55, 1.1, l, .42, f, .1 if x < 0 else -.1)
        for k in range(8): y_ = 1.45 - k * .042; z0 = -l / 2 + .04 + .03 * (k % 3); w = [.2, .28, .15, .32, .22, .12, .26, .18][k] * l / .6; a = .1 if x < 0 else -.1; dx = z0 + w / 2; boite(x + dx * math.cos(a) + .021 * math.sin(a), 2.55 + dx * math.sin(a) - .021 * math.cos(a), y_, w, .002, .014, M(['#7fe08f', '#7fc8ff', '#ffd36a', '#ff8fb0'][k % 4], .5, lum=2), 0, a)
    clavier(-.84, 2.18, .9, .05, '#23272e')
    # Bras robot
    rx, ry = .42, 2.22; cyl(rx, ry, .9, .1, .06, noir); cyl(rx, ry, .96, .075, .1, orange); boule(rx, ry, 1.08, .065, noir); tube([(rx, ry, 1.08), (rx + .05, ry - .03, 1.42)], .038, orange); boule(rx + .05, ry - .03, 1.42, .052, noir); tube([(rx + .05, ry - .03, 1.42), (rx + .34, ry - .1, 1.5)], .03, orange); boule(rx + .34, ry - .1, 1.5, .04, noir); tube([(rx + .34, ry - .1, 1.5), (rx + .38, ry - .11, 1.36)], .02, ch); [tube([(rx + .38 + s * .008, ry - .11, 1.36), (rx + .38 + s * .035, ry - .11, 1.31), (rx + .38 + s * .02, ry - .11, 1.26)], .008, noir) for s in (-1, 1)]; boite(rx + .38, ry - .11, 1.2, .05, .05, .05, bl, .004)
    # Imprimante 3D à gauche
    ix, iy = -1.12, 1.25; boite(ix, iy, 0, .7, .55, .8, blanc, .015); boite(ix, iy, .8, .5, .46, .05, noir, .01); [boite(ix + a * .23, iy + .1, .85, .035, .035, .55, ch, .004) for a in (-1, 1)]; boite(ix, iy + .1, 1.38, .5, .06, .04, noir, .006); boite(ix, iy + .08, 1.12, .46, .03, .03, ch, .004); boite(ix + .03, iy + .05, 1.06, .07, .07, .12, orange, .008); boite(ix, iy, .87, .34, .32, .012, M('#2a3340', .2), .002); tour(ix + .0, iy, .882, [(0, 0), (.07, 0), (.09, .05), (.06, .1), (.075, .15), (.07, .15), (0, .02)], M('#4fc3ff', .35)); lampe(ix, iy - .1, 1.25, 1.5, '#ffffff', .03)
    # Chariot à droite : drone, casque, outils
    dx, dy = 1.12, 1.2; [boite(dx, dy, z, .62, .46, .03, blanc, .008) for z in (.2, .55, .88)]; [cyl(dx + a * .28, dy + b * .2, .03, .014, .87, ch) for a in (-1, 1) for b in (-1, 1)]; [boule(dx + a * .28, dy + b * .2, .035, .035, noir) for a in (-1, 1) for b in (-1, 1)]
    boite(dx, dy, .95, .16, .12, .055, noir, .02); [(tube([(dx, dy, .98), (dx + a * .17, dy + b * .14, 1.0)], .011, noir), cyl(dx + a * .17, dy + b * .14, .97, .018, .05, orange), cyl(dx + a * .17, dy + b * .14, 1.022, .09, .003, M('#dfeaf2', .2, vernis=.4), arrondi=0)) for a in (-1, 1) for b in (-1, 1)]; [boite(dx - .14 + i * .28, dy, .58, .22, .3, .16, M(['#4fc3ff', '#ff8a3d'][i], .5), .012) for i in range(2)]; objet(E_, 'circuit_board', dx, dy, .23, .4, taille=.1)
    for x in (-.85, .85): boite(x, 1.4, 3.26, .5, 1.6, .03, M('#ffffff', .5, lum=4.5), .004); panneau(x, 1.4, 3.22, .5, 1.6, 40, '#f2f9ff', (x, 1.4, 0))
    jour(70, '#f2f9ff', 45, .25); return dict(expo=-.45)
