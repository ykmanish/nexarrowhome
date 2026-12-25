/**
 * The 3D arrow, worked out by the graphics card for every angle, so it turns as
 * smoothly as the page scrolls and is sharp at every size.
 *
 * One fragment shader walks along each pixel's ray through the shape: the logo's
 * outline as a distance field (/pictures/arrow.bin, 96 x 96 half floats), pushed out
 * into a rounded solid and covered in leather. The still picture in the page
 * comes from this same shader, so the change to the live one cannot be seen.
 *
 * What stands between `#ifdef SNOW` and `#endif` is only there in the season
 * (lib/season.js), when snow settles on it.
 */

const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2. - 1., 0, 1); }`;

const FRAGMENT = `precision highp float;
uniform highp sampler2D field;
uniform highp sampler3D skin;
uniform vec2 size;
uniform mat3 turn;
uniform int samples;
out vec4 color;

const float SCALE = 1.15, HALF = .34, ROUND = .145, CAMERA = 6., LENS = 4.3;
const vec3 ALBEDO = vec3(1., .0657, .0029);
const vec3 KEY = normalize(vec3(-.4833, .6853, .5448));
#ifdef SNOW
uniform float snow, frame;
const float LIFT = .15;
vec3 up;
#define STEPS 150
#else
#define STEPS 90
const float frame = .79;
#endif

float outline(vec2 p) { vec2 q = clamp(p, -.97, .97); return texture(field, q * .5 + .5).r + length(p - q); }

/* The same field read as a smooth surface, so highlights show no grid. */
float smoothOutline(vec2 p) {
  vec2 x = (clamp(p, -.97, .97) * .5 + .5) * 96. - .5, f = fract(x);
  x = floor(x) + .5;
  vec2 g = 1. - f, a = g * g * g / 6., b = (4. - 6. * f * f + 3. * f * f * f) / 6., d = f * f * f / 6., c = 1. - a - b - d;
  vec2 s = a + b, t = c + d, u = (x - 1. + b / s) / 96., v = (x + 1. + d / t) / 96.;
  return s.y * (s.x * texture(field, u).r + t.x * texture(field, vec2(v.x, u.y)).r)
       + t.y * (s.x * texture(field, vec2(u.x, v.y)).r + t.x * texture(field, v).r);
}

float solid(vec3 p) {
  vec2 w = vec2(outline(p.xy), abs(p.z) - HALF) + ROUND;
  return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - ROUND;
}

#ifdef SNOW
/* The snow is the same shape once more, lifted a little and drawn in, so it comes out only
   on top, where snow can lie. It starts on the edges that face straight up and creeps
   outward and grows thicker as more of it falls. */
float drift(vec3 p) {
  float lift = LIFT * snow, bumps = sin(p.x * 5.1 + 1.4 * sin(p.z * 4.3)) * sin(p.z * 5.9 + p.y * 3.7 + 1.2 * sin(p.x * 3.7));
  return solid(p - up * lift) + lift * mix(.86, .30, snow) * (1. + .34 * bumps);
}
float scene(vec3 p) {
  float d = solid(p);
  return d > LIFT + .06 ? d - LIFT * snow : min(d, drift(p));
}
#else
#define scene solid
#endif

vec3 normalAt(vec3 p) {
  vec2 e = vec2(.01, 0);
  vec2 g = vec2(smoothOutline(p.xy + e.xy) - smoothOutline(p.xy - e.xy), smoothOutline(p.xy + e.yx) - smoothOutline(p.xy - e.yx)) / .02;
  vec2 w = max(vec2(smoothOutline(p.xy), abs(p.z) - HALF) + ROUND, 0.);
  return normalize(vec3(g * w.x, sign(p.z) * w.y) + 1e-6);
}

/* The leather: slope in rgb, seams in a. A side seen at a slant shows its grain squeezed into
   rows of dots, so there it is averaged along the slant and fades out. */
vec4 leather(vec3 p, vec3 ray, vec3 n) {
  float across = dot(ray, n), facing = max(abs(across), .05);
  mat3 cut = mat3(.80, .36, -.48, -.6, .48, -.64, 0., .8, .6) * 6.;
  vec3 at = cut * p, strip = cut * (ray - across * n) / facing * .55 / size.x;
  float lod = log2(max(955. / size.x * max(1., .4 / facing), 1.));
  vec4 grain = textureLod(skin, at - strip, lod) + textureLod(skin, at, lod) + textureLod(skin, at + strip, lod);
  return mix(vec4(0, 0, 0, 1), grain / 3. * vec4(vec3(2), 1) - vec4(vec3(1), 0), smoothstep(.16, .74, facing));
}

float panel(vec3 d, vec3 n, vec3 u, vec2 s, float blur) {
  float c = dot(d, n);
  if (c <= 0.) return 0.;
  vec3 q = d / c;
  vec2 a = abs(vec2(dot(q, u), dot(q, cross(n, u)))) - s;
  return smoothstep(blur, -blur, max(a.x, a.y));
}

/* The studio: a bright room with a window, a side strip and a light behind. */
vec3 studio(vec3 d) {
  vec3 n = normalize(vec3(-.55, .78, .62));
  vec3 c = mix(vec3(.42, .45, .52), vec3(.92, .95, 1.02), smoothstep(-1., 1., d.y));
  c += vec3(1., .97, .93) * 6.2 * panel(d, n, normalize(cross(n, vec3(0, 1, 0))), vec2(.75, .5), .26);
  c += vec3(.86, .94, 1.) * 2.2 * panel(d, normalize(vec3(.95, .25, .35)), vec3(0, 1, 0), vec2(.95, .22), .22);
  c += 2.4 * panel(d, normalize(vec3(.1, .5, -1.)), vec3(1, 0, 0), vec2(1.1, .25), .26);
  return c;
}

/* The same room without the window, as the soft light that falls on a side. */
vec3 roomLight(vec3 n) {
  return vec3(.8998, .9383, 1.0146) + vec3(.3332, .3353, .3369) * n.y + vec3(-.163, -.1578, -.1538) * n.z + vec3(.1684, .1827, .1934) * n.x
       + vec3(.0391, .042, .0441) * n.x * n.y + vec3(-.1505, -.1494, -.1486) * n.y * n.z + vec3(.0209, .0191, .0178) * (3. * n.z * n.z - 1.)
       + vec3(.0716, .0798, .086) * n.x * n.z + vec3(.0482, .0526, .0559) * (n.x * n.x - n.y * n.y);
}

float nook(vec3 p, vec3 n) {
  float sum = 0., k = 1.;
  for (int i = 0; i < 5; i++) { float h = .03 + .1 * float(i); sum += (h - solid(p + n * h)) * k; k *= .72; }
  return clamp(1. - 1.15 * sum, 0., 1.);
}

float open(vec3 p, vec3 d, float width) {
  float t = .03, r = 1.;
  for (int i = 0; i < 14; i++) { float h = solid(p + d * t); r = min(r, .5 + h / (width * t)); if (r < 0. || t > 1.6) break; t += clamp(h, .03, .2); }
  r = clamp(r, 0., 1.);
  return r * r * (3. - 2. * r);
}

vec3 shade(vec3 p, vec3 ray) {
  vec3 flat_ = normalAt(p);
  vec4 hide = leather(p, ray, flat_);
  vec3 n = normalize(flat_ - hide.rgb * .33);
  vec3 base = ALBEDO * mix(.82, 1., hide.a);
#ifdef SNOW
  // Right beside the snow, a little of it sits in the seams. As long as the snow is thin, that is a narrower strip.
  float thick = min(snow * 3., 1.);
  base = mix(base, vec3(.72, .75, .8), thick * smoothstep(.02 * thick + 1e-4, .0, drift(p)) * smoothstep(.85, .25, hide.a) * .5);
#endif
  if (dot(n, ray) > 0.) n = normalize(n - 1.02 * dot(n, ray) * ray);
  vec3 N = turn * n, D = turn * ray, light = transpose(turn) * KEY;
  float ao = nook(p, flat_);
  vec3 soft = max(vec3(ao), ((ao * (2.0404 * ALBEDO - .3324) + (-4.7951 * ALBEDO + .6417)) * ao + (2.7552 * ALBEDO + .6903)) * ao);
  vec3 lit = roomLight(N) * soft + vec3(1., .97, .93) * 1.94 * max(dot(N, KEY), 0.) * open(p + flat_ * .02, light, .5);
  float f = .029 + .58 * pow(1. - max(dot(-ray, n), 0.), 5.);
  vec3 r = reflect(ray, n);
  float clear = open(p + flat_ * .02, r, .3);
  vec3 mirror = mix(ALBEDO * roomLight(turn * r) * .8, studio(turn * r), clear);
  return base * lit * (1. - f) + mirror * f * mix(.5, 1., hide.a);
}

#ifdef SNOW
/* Snow scatters the light it takes in, so its shaded side stays bright and turns blue. */
vec3 shadeSnow(vec3 p, vec3 ray) {
  vec3 q = p - up * LIFT * snow, n = normalAt(q);
  float lod = log2(max(955. / size.x, 1.));
  vec3 soft = textureLod(skin, q * 1.9, 2.).rgb - .5, grain = textureLod(skin, q * 15., lod + 1.2).rgb + textureLod(skin, q.yzx * 23., lod + 1.6).rgb - 1.;
  vec3 N = turn * normalize(n + soft * .22 + grain * .30);
  vec3 lit = roomLight(N) * vec3(.90, .985, 1.08) + vec3(1., .975, .94) * 1.9 * max(dot(N, KEY) * .72 + .28, 0.);
  return vec3(.83, .84, .855) * lit * mix(.70, 1., smoothstep(-.01, .085, solid(p)));
}
#endif

vec3 film(vec3 x) {
  x *= .62;
  vec3 y = x * 1.12;
  y = clamp((y * (2.51 * y + .03)) / (y * (2.43 * y + .59) + .14), 0., 1.);
  return pow(clamp(mix(x, y, .72), 0., 1.), vec3(1. / 2.2));
}

vec4 look(vec2 at) {
  vec3 ray = normalize(vec3((at / size * 2. - 1.) * frame + vec2(-.0024, .0098), -LENS));
  vec3 eye = vec3(0, 0, CAMERA / SCALE) * turn;
  ray = ray * turn;
  float b = dot(eye, ray), h = b * b - dot(eye, eye) + 1.26;
#ifdef SNOW
  h += .5 * snow;
#endif
  if (h < 0.) return vec4(0);
  float t = -b - sqrt(h), far = -b + sqrt(h), pixel = 2. * frame / (LENS * size.x * float(samples)), near = 1e3, best = t;
  // A ray that never gets past the shape in this many steps is grazing it: that is a hit.
  bool hit = true;
  for (int i = 0; i < STEPS; i++) {
    float d = scene(eye + ray * t);
    if (d / t < near) { near = d / t; best = t; }
    if (d < .0005) break;
    t += d;
    if (t > far) { hit = false; break; }
  }
  float cover = hit ? 1. : clamp(1. - near / pixel, 0., 1.);
  if (cover <= 0.) return vec4(0);
  vec3 spot = eye + ray * best;
#ifdef SNOW
  // The leather is asked for in one place only: written twice, it would take browsers on Windows twice as long to compile.
  // With no snow yet the two surfaces are one and the same, and all of it is leather.
  float thick = min(snow * 3., 1.), lies = drift(spot), white = clamp((solid(spot) - lies) / (pixel * t * 1.5) + .5 * smoothstep(0., .06, snow), 0., 1.);
  vec3 seen = vec3(0);
  if (white < 1.) seen = shade(spot, ray);
  if (white > 0.) seen = mix(seen, shadeSnow(spot, ray), white);
  else seen *= mix(1., mix(.78, 1., smoothstep(0., .03 * thick + 1e-4, lies)), thick);
  return vec4(seen, 1) * cover;
#else
  return vec4(shade(spot, ray), 1) * cover;
#endif
}

void main() {
#ifdef SNOW
  up = vec3(0, 1, 0) * turn;
#endif
  vec4 sum = vec4(0);
  for (int y = 0; y < samples; y++)
    for (int x = 0; x < samples; x++) {
      vec4 s = look(gl_FragCoord.xy - .5 + (vec2(x, y) + .5) / float(samples));
      sum += vec4(film(s.rgb / max(s.a, 1e-4)) * s.a, s.a);
    }
  color = sum / float(samples * samples);
}`;

/* One slice of the leather: rounded cells with seams between them, repeating every ten. */
const SKIN = 96;
const LEATHER = `#version 300 es
precision highp float;
uniform float slice;
out vec4 color;
vec3 site(vec3 c) { vec3 p = fract(mod(c, 10.) * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
vec4 cell(vec3 x) {
  vec3 i = floor(x), f = fract(x), a = vec3(0), b = vec3(0);
  float m = 9., k = 9.;
  for (int n = 0; n < 27; n++) {
    vec3 g = vec3(n % 3, n / 3 % 3, n / 9) - 1.;
    vec3 r = g + .5 + (site(i + g) - .5) * .58 - f;
    float d = dot(r, r);
    if (d < m) { k = m; b = a; m = d; a = r; } else if (d < k) { k = d; b = r; }
  }
  float w = sqrt(k) - sqrt(m);
  return vec4((normalize(a) - normalize(b)) * smoothstep(.36, .02, w) * .62 + a * .34, smoothstep(.0, .2, w));
}
void main() {
  vec4 sum = vec4(0);
  for (int n = 0; n < 8; n++) sum += cell((vec3(gl_FragCoord.xy, slice + .5) + (vec3(n & 1, n >> 1 & 1, n >> 2) - .5) * .5) * 10. / ${SKIN}.);
  color = vec4(sum.rgb / 16. + .5, sum.a / 8.);
}`;

const rad = Math.PI / 180;

/** Object to world, column by column, for a turn (1 is a full circle) and a lean. */
export function pose(turn, leanX = 0, leanY = 0) {
  const a = turn * 2 * Math.PI;
  const x = (-14 + 7 * Math.sin(a) + leanY * 9) * rad;
  const y = (-30 + leanX * 13) * rad + a;
  const z = 8 * rad;
  const [A, B, C, D, E, F] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)];
  return [C * E + D * B * F, A * F, -D * E + C * B * F, -C * F + D * B * E, A * E, D * F + C * B * E, D * A, -B, C * A];
}

/**
 * Where a point of the arrow comes to lie in the drawing: `x` and `y` from -1 to 1
 * across the arrow's square, `near` how much larger its distance makes things there.
 */
export function project(m, [x, y, z]) {
  const [X, Y, Z] = [0, 1, 2].map((i) => m[i] * x + m[i + 3] * y + m[i + 6] * z);
  const eye = 6 / 1.15;
  const lens = 4.3 / (eye - Z);
  return { x: (lens * X + 0.0024) / 0.79, y: (lens * Y - 0.0098) / 0.79, near: eye / (eye - Z) };
}

function build(gl, fragment) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return program;
}

function texture(gl, unit, kind, near) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(kind, gl.createTexture());
  gl.texParameteri(kind, gl.TEXTURE_MIN_FILTER, near);
  gl.texParameteri(kind, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
}

/**
 * Sets everything up beside the page: the programs are compiled first, then
 * the shape is uploaded and the leather painted. Ask `ready()` now and then
 * until it says yes; it throws when this device cannot do it. Asking for the
 * outcome any earlier would hold the page up until the graphics chip is done.
 * `snowy` is for the season, when `draw` is also told how much snow lies there.
 */
export function createRenderer(canvas, field, snowy = false) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, stencil: false });
  if (!gl) return null;
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  const programs = [build(gl, `#version 300 es\n${snowy ? "#define SNOW\n" : ""}${FRAGMENT}`), build(gl, LEATHER)];
  const [arrow, leather] = programs;
  let at;
  let painted;

  const compiled = () => !parallel || programs.every((p) => gl.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR));
  const paint = () => {
    if (!programs.every((p) => gl.getProgramParameter(p, gl.LINK_STATUS))) throw new Error("arrow: no program");
    // The questions come before the work, since each answer waits for all work given out before it.
    at = Object.fromEntries(["field", "skin", "size", "turn", "samples", "snow", "frame"].map((name) => [name, gl.getUniformLocation(arrow, name)]));
    const slice = gl.getUniformLocation(leather, "slice");

    texture(gl, 1, gl.TEXTURE_3D, gl.LINEAR_MIPMAP_LINEAR);
    gl.texStorage3D(gl.TEXTURE_3D, 5, gl.RGBA8, SKIN, SKIN, SKIN);
    const skin = gl.getParameter(gl.TEXTURE_BINDING_3D);
    gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer());
    gl.viewport(0, 0, SKIN, SKIN);
    gl.useProgram(leather);
    for (let i = 0; i < SKIN; i += 1) {
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, skin, 0, i);
      gl.uniform1f(slice, i);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.generateMipmap(gl.TEXTURE_3D);

    texture(gl, 0, gl.TEXTURE_2D, gl.LINEAR);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, 96, 96, 0, gl.RED, gl.HALF_FLOAT, new Uint16Array(field));

    gl.useProgram(arrow);
    gl.uniform1i(at.field, 0);
    gl.uniform1i(at.skin, 1);
    painted = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
  };

  return {
    gl,
    ready() {
      if (gl.isContextLost()) throw new Error("arrow: context lost");
      if (!painted) {
        if (compiled()) paint();
        return false;
      }
      if (gl.getSyncParameter(painted, gl.SYNC_STATUS) !== gl.SIGNALED) return false;
      if (gl.getError() !== gl.NO_ERROR) throw new Error("arrow: not supported");
      return true;
    },
    /** `room` is how much wider than the arrow's square the canvas is. */
    draw(matrix, samples = 1, snow = 0, room = 1) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.size, canvas.width, canvas.height);
      gl.uniformMatrix3fv(at.turn, false, matrix);
      gl.uniform1i(at.samples, samples);
      gl.uniform1f(at.snow, snow);
      gl.uniform1f(at.frame, 0.79 * room);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    free() {
      for (const kind of [gl.TEXTURE_2D, gl.TEXTURE_3D]) gl.deleteTexture(gl.getParameter(kind === gl.TEXTURE_2D ? gl.TEXTURE_BINDING_2D : gl.TEXTURE_BINDING_3D));
      programs.forEach((p) => gl.deleteProgram(p));
    },
  };
}
