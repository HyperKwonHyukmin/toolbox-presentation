"""표지 영상(dive)과 마무리 그림(morning). 조선소 모델(shipyard-openworld/blender/shipyard.blend)을 읽기만 한다.
blender -b <shipyard.blend> --python blender/yard.py -- <still|film> <출력> <dawn|morning> <t> [가로 표본 노출]
t 는 카메라 경로 위의 자리(0 전경, 1 다가간 전경, 2 판 앞). film 은 첫 장과 끝 장 번호를 t 대신 a-b 로 받는다.
"""
import bpy, sys, math, time, json, os
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index('--')+1:]; MODE, OUT, SKY, WHEN = A[:4]; W = int(A[4]) if len(A) > 4 else 960; SPP = int(A[5]) if len(A) > 5 else 16; EXP = float(A[6]) if len(A) > 6 else None
HERE = os.path.dirname(os.path.abspath(__file__)); YARD = 'C:/Coding/Hyperkwon/shipyard-openworld'; TEX = 'C:/Coding/Hyperkwon/hitess-field-samples/tack-weld/assets/'
sc = bpy.context.scene; lin = lambda h: tuple((c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2], 16)/255 for i in (1, 3, 5)))
for o in bpy.data.objects:
    if o.name in ('proxy', 'gproxy'): o.hide_render = True
    elif o.type == 'MESH': o.hide_render = False

# ---- 하늘과 등
ST = dict(dawn=dict(hdr='night', sky=.42, el=30, az=150, sun=(.03, .05, .1), lamps=1.25, rot=2.6, exp=.3, tint=(.36, .58, 1.0)), morning=dict(hdr='sunset', sky=.42, el=38, az=152, sun=(5.6, 4.6, 3.4), lamps=0, rot=5.4, exp=.05, tint=(1, .98, 1)))[SKY]
wt = sc.world.node_tree; env = next(n for n in wt.nodes if n.type == 'TEX_ENVIRONMENT'); bg = next(n for n in wt.nodes if n.type == 'BACKGROUND'); mp = next(n for n in wt.nodes if n.type == 'MAPPING')
env.image = bpy.data.images.load(f"{YARD}/assets/hdri/{ST['hdr']}_nosun.hdr"); bg.inputs[1].default_value = ST['sky']; mp.inputs['Rotation'].default_value[2] = ST['rot']
mx = wt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; mx.inputs[7].default_value = (*ST['tint'], 1); wt.links.new(env.outputs[0], mx.inputs[6]); wt.links.new(mx.outputs[2], bg.inputs[0])
sun = bpy.data.objects['Sun']; e, a = math.radians(ST['el']), math.radians(ST['az']); d = Vector((math.cos(e)*math.sin(a), math.cos(e)*math.cos(a), math.sin(e))); sun.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); m = max(ST['sun']); sun.data.energy = m; sun.data.color = [c/m for c in ST['sun']]; sun.data.angle = .02; sun.hide_render = False
J = json.load(open(YARD+'/web/public/data/world.json', encoding='utf8')); LS = J.get('lights') or J.get('lamps') or []
for i, l in enumerate(LS):
    o = bpy.data.objects.get(f'L{i}')
    if not o: continue
    o.data.energy = l[3]*ST['lamps']; o.hide_render = o.data.energy <= 0

if ST['lamps']:  # 멀리서 등이 점으로 보이게
    gm = bpy.data.materials.new('등불'); gm.use_nodes = True; gm.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, .86, .66, 1); gm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 26
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=.32); s0 = bpy.context.object; s0.data.materials.append(gm); s0.location = (0, 0, -500); s0.visible_diffuse = s0.visible_glossy = s0.visible_shadow = False
    for l in LS:
        if l[2] > 12: s1 = s0.copy(); s1.location = l[:3]; sc.collection.objects.link(s1)

# ---- 도크 바닥의 판 한 장
dg = bpy.context.evaluated_depsgraph_get()
def floor(x, y, top=40): ok, p, n, _, ob, _ = sc.ray_cast(dg, Vector((x, y, top)), Vector((0, 0, -1))); return (p.z, ob.name) if ok else (0, None)
PX, PY = -49.6, 24.; PZ, on = floor(PX, PY); print('FLOOR', PZ, on, [floor(PX+i*3, PY+j*3)[0].__round__(2) for i in (-2, 0, 2) for j in (-2, 0, 2)])
def img(n, cs='sRGB'): i = bpy.data.images.load(TEX+n+'.webp', check_existing=True); i.colorspace_settings.name = cs; return i
def steel(name, base, scale, metal, tint=None, alpha=False, bump=1.):
    m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']; tc = n.new('ShaderNodeTexCoord'); mpn = n.new('ShaderNodeMapping'); mpn.inputs['Scale'].default_value = (scale,)*3; l.new(tc.outputs['UV'], mpn.inputs[0])
    def t(s, cs): q = n.new('ShaderNodeTexImage'); q.image = img(base+s, cs); l.new(mpn.outputs[0], q.inputs[0]); return q.outputs[0]
    c = t('_color', 'sRGB')
    if tint: g = n.new('ShaderNodeMix'); g.data_type = 'RGBA'; g.blend_type = 'MULTIPLY'; g.inputs[0].default_value = 1; l.new(c, g.inputs[6]); g.inputs[7].default_value = (*tint, 1); c = g.outputs[2]
    l.new(c, b.inputs['Base Color']); nm = n.new('ShaderNodeNormalMap'); nm.inputs[0].default_value = bump; l.new(t('_normal', 'Non-Color'), nm.inputs[1]); l.new(nm.outputs[0], b.inputs['Normal']); b.inputs['Metallic'].default_value = metal
    r = n.new('ShaderNodeSeparateColor'); l.new(t('_rough', 'Non-Color'), r.inputs[0]); l.new(r.outputs[1], b.inputs['Roughness'])
    if alpha:  # 둘레를 원래 바닥으로 흐린다
        v = n.new('ShaderNodeVectorMath'); v.operation = 'DISTANCE'; v.inputs[1].default_value = (.5, .5, 0); l.new(tc.outputs['Generated'], v.inputs[0]); mr = n.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .5; mr.inputs[2].default_value = .08; mr.interpolation_type = 'SMOOTHSTEP'; l.new(v.outputs['Value'], mr.inputs[0]); l.new(mr.outputs[0], b.inputs['Alpha'])
    return m
def box(name, size, loc, mat, rot=0, uv=.4):
    x, y, z = (s/2 for s in size); V = [(sx*x, sy*y, sz*z) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]; F = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); u = me.uv_layers.new()
    for f in me.polygons:
        k = max(range(3), key=lambda i: abs(f.normal[i])); ax = [i for i in range(3) if i != k]
        for li in f.loop_indices: c = me.vertices[me.loops[li].vertex_index].co; u.data[li].uv = (c[ax[0]]*uv+.5, c[ax[1]]*uv+.5)
    o = bpy.data.objects.new(name, me); o.location = loc; o.rotation_euler[2] = rot; me.materials.append(mat); sc.collection.objects.link(o); return o
near = steel('near', 'floor', 1, .05, (1.5, 1.4, 1.27) if SKY == 'dawn' else (2.1, 1.95, 1.75), True); fl = box('near', (52, 52, .002), (PX, PY, PZ+.012), near, 0, 1/3)
plate = steel('plate1', 'plate', 1, .35, (.95, 1.0, 1.1) if SKY == 'dawn' else (1.5, 1.5, 1.55)); TH = math.radians(-52)
box('판', (.02, 2.0, 1.5), (PX, PY, PZ+.75+.013), plate, TH, .45)
bead = bpy.data.materials.new('bead1'); bead.use_nodes = True; bb = bead.node_tree.nodes['Principled BSDF']; bb.inputs['Base Color'].default_value = (.5, .52, .55, 1); bb.inputs['Metallic'].default_value = .9; bb.inputs['Roughness'].default_value = .3
f1 = bpy.data.fonts.load('C:/Windows/Fonts/seguisb.ttf'); chalk = bpy.data.materials.new('백묵'); chalk.use_nodes = True; cb = chalk.node_tree.nodes['Principled BSDF']; cb.inputs['Base Color'].default_value = (.8, .82, .8, 1); cb.inputs['Roughness'].default_value = .9
for s, z, h in (('12t  2000 × 1500', 1.24, .13), ('283 kg', 1.08, .10)):
    tcu = bpy.data.curves.new(s, 'FONT'); tcu.body = s; tcu.font = f1; tcu.size = h; to_ = bpy.data.objects.new(s, tcu); to_.data.materials.append(chalk); sc.collection.objects.link(to_); p = Vector((.0125, -.9, 0)); p.rotate(Matrix.Rotation(TH, 3, 'Z')); to_.location = (PX+p.x, PY+p.y, PZ+.013+z); to_.rotation_euler = (math.pi/2, 0, TH+math.pi/2)
for i in (-1, 1):  # 가용접 두 점
    p = Vector((.013, i*.7, 0)); p.rotate(Matrix.Rotation(TH, 3, 'Z')); bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=24, ring_count=12, location=(PX+p.x, PY+p.y, PZ+.016)); b = bpy.context.object; b.scale = (.011, .03, .011); b.rotation_euler[2] = TH; b.data.materials.append(bead); [setattr(f, 'use_smooth', True) for f in b.data.polygons]
def area(name, loc, to, size, w, col): q = bpy.data.lights.new(name, 'AREA'); q.energy = w; q.size = size; q.color = col; o = bpy.data.objects.new(name, q); o.location = loc; o.rotation_euler = (Vector(to)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o); return o
if SKY == 'dawn': area('작업등', (PX+3.0, PY-3.8, PZ+4.2), (PX, PY, PZ+.7), .5, 430, (1, .85, .64)); area('테두리빛', (PX-4, PY+4.5, PZ+4), (PX, PY, PZ+.8), 1.5, 260, (.45, .68, 1))

# ---- 카메라: 전경에서 판 앞까지 한 번에
KEY = [((-24, -236, 82), (-40, 190, 34), 30), ((-28, -172, 58), (-42, 180, 28), 30), ((-42, -78, 36), (-47, 90, 6), 29), ((PX+1.6, -14, 17), (PX-.4, 60, -4), 27), ((PX+1.9, 9.5, 0), (PX-.7, PY+9, PZ+2.6), 26), ((PX-.1, PY-5.3, PZ+1.42), (PX-1.75, PY+4, PZ+1.80), 27)]
KT = [0, 1, 1.36, 1.62, 1.82, 2]
cam = bpy.data.objects.new('Film', bpy.data.cameras.new('Film')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.clip_end = 14000; cam.data.clip_start = .05
def herm(P, T, t):
    k = max(0, min(len(T)-2, sum(t >= v for v in T)-1)); h = T[k+1]-T[k]; u = (t-T[k])/h
    def tan(i):
        if i in (0, len(T)-1): return 0*P[0]
        a, b = (P[i]-P[i-1])/(T[i]-T[i-1]), (P[i+1]-P[i])/(T[i+1]-T[i]); return (a+b)/2
    return P[k]*(2*u**3-3*u**2+1)+tan(k)*h*(u**3-2*u**2+u)+P[k+1]*(-2*u**3+3*u**2)+tan(k+1)*h*(u**3-u**2)
LP = [Vector((x, y, math.log(max(z-PZ, .1)))) for (x, y, z), _, _ in KEY]; TP = [Vector(v) for _, v, _ in KEY]; LN = [Vector((v, 0, 0)) for _, _, v in KEY]
def pose(t):
    p = herm(LP, KT, t); q = Vector((p.x, p.y, math.exp(p.z)+PZ)); to = herm(TP, KT, t); cam.location = q; cam.rotation_euler = (to-q).to_track_quat('-Z', 'Y').to_euler(); cam.data.lens = herm(LN, KT, t).x
ease = lambda u: u*u*u*(u*(6*u-15)+10)
FPS, HOLD, DIVE = 24, 72, 132  # 다가가기 3초, 내려가기 5.5초
def at(f): return ease(f/HOLD)*1. if f <= HOLD else 1+ease((f-HOLD)/DIVE)
sc.render.engine = 'CYCLES'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .03; sc.cycles.max_bounces = 4; sc.cycles.sample_clamp_indirect = 3; sc.cycles.use_light_tree = True; sc.render.use_persistent_data = True
sc.render.resolution_x = W; sc.render.resolution_y = round(W*9/32)*2; sc.render.resolution_percentage = 100; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = ST['exp'] if EXP is None else EXP; sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 95
if MODE == 'still':
    for w in WHEN.split(','): pose(float(w)); sc.render.filepath = OUT+w+'.jpg'; t = time.time(); bpy.ops.render.render(write_still=True); print('TIME', w, round(time.time()-t, 1), flush=True)
else:
    a, b = map(int, WHEN.split('-'))
    for f in range(a, b+1):
        p = f'{OUT}{f:04d}.jpg'
        if os.path.exists(p): continue
        pose(at(f)); sc.render.filepath = p; t = time.time(); bpy.ops.render.render(write_still=True); print('TIME', f, round(time.time()-t, 1), flush=True)
