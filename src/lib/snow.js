/**
 * Falling snow, worked out by the graphics card. Every flake's place follows from
 * the time alone, so there is nothing to keep track of and nothing that can
 * stutter: near ones are larger, faster and softer, all of them share one wind,
 * and they part a little around the pointer.
 */

const VERTEX = `#version 300 es
precision highp float;
uniform vec2 size, range;
uniform float time, wind, climb, fallen;
uniform vec3 hand;
uniform vec4 words;
out vec2 at;
out float soft, strength;

uint state;
float rnd() {
  state = state * 747796405u + 2891336453u;
  uint w = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
  return float((w >> 22u) ^ w) / 4294967296.;
}

void main() {
  state = uint(gl_InstanceID) * 7919u + 17u;
  rnd();
  // How near it is: 0 at the back, 1 beside the arrow, 3 right in front of the eye.
  float near = mix(range.x, range.y, pow(rnd(), 1.7));
  float radius = near < 1. ? mix(.9, 3.3, near) : mix(3.3, 21., (near - 1.) * .5);
  vec2 room = size + 120.;
  vec2 p = vec2(rnd(), rnd()) * room;
  p.x += wind * (.35 + .65 * near);
  p.y += time * (20. + 30. * near) * mix(.8, 1.2, rnd()) - climb * (.12 + .22 * near);
  float a = rnd() * 6.2832, b = rnd() * 6.2832;
  p.x += sin(time * mix(.22, .5, rnd()) + a) * mix(10., 30., rnd()) + sin(time * mix(.7, 1.3, rnd()) + b) * 4.;
  p = mod(p, room) - 60.;

  vec2 away = p - hand.xy;
  p += away / (length(away) + 1.) * 46. * exp(-dot(away, away) / 22000.) * hand.z * min(near + .3, 1.6);

  // It comes one by one, and thins out behind the words.
  vec2 gap = max(abs(p - words.xy) - words.zw, 0.);
  float clear = near < 1. ? mix(.16, 1., smoothstep(0., 110., length(gap))) : 1.;
  strength = smoothstep(0., .2, fallen * 1.2 - rnd()) * clear * (near < 1. ? mix(.5, .95, near) : mix(.5, .2, (near - 1.) * .5));
  soft = near < 1. ? .75 : .95;

  vec2 corner = vec2(gl_VertexID % 2, gl_VertexID / 2) * 2. - 1.;
  at = corner;
  p += corner * (radius + .6);
  gl_Position = vec4(p.x / size.x * 2. - 1., 1. - p.y / size.y * 2., 0, 1);
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
in vec2 at;
in float soft, strength;
out vec4 color;
void main() { color = vec4(smoothstep(1., 1. - soft, length(at)) * strength); }`;

/**
 * One layer of it on `canvas`: `range` is how near its flakes are, `share` how many
 * there are for every million pixels of the window, `sharp` the most device pixels
 * it uses for one of the page. Returns null where this cannot run.
 */
export function createSnow(canvas, { range, share, most, sharp }) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const at = Object.fromEntries(["size", "range", "time", "wind", "climb", "fallen", "hand", "words"].map((name) => [name, gl.getUniformLocation(program, name)]));
  gl.uniform2f(at.range, ...range);

  let width = 0;
  let height = 0;
  let count = 0;

  return {
    fit() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      // Flakes are soft, so a large screen does not need all its pixels for them.
      const ratio = Math.min(window.devicePixelRatio || 1, sharp, Math.sqrt(3e6 / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.size, width, height);
      count = Math.min(most, Math.round((share * width * height) / 1e6));
    },
    draw({ time, wind, climb, fallen, hand, words }) {
      gl.uniform1f(at.time, time);
      gl.uniform1f(at.wind, wind);
      gl.uniform1f(at.climb, climb);
      gl.uniform1f(at.fallen, fallen);
      gl.uniform3f(at.hand, hand.x, hand.y, hand.near);
      gl.uniform4f(at.words, ...words);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
    },
    free() {
      gl.deleteProgram(program);
    },
  };
}
