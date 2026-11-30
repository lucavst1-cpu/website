/**
 * The data-driven heat field behind the hero (D17, D23).
 *
 * Raw WebGL, one fragment shader, no library. Three.js was deliberately rejected (D26):
 * this needs no scene graph, camera or loader, and the whole effect is ~4 KB of shader.
 *
 * The field is brightest at the bottom, which is what makes the black hero type legible
 * where it sits (D21). It drifts upward, so it reads as continuing past the bottom edge
 * rather than ending there. That is the agreed mitigation for a first screen with no cue.
 */

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;

uniform vec2  u_res;
uniform float u_time;
uniform float u_cool;     // 0 = full heat, 1 = fully cooled
uniform float u_distort;  // refraction strength, 0..1

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

vec3 rampOf(float t, vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4) {
  if (t < 0.25) return mix(c0, c1, t / 0.25);
  if (t < 0.50) return mix(c1, c2, (t - 0.25) / 0.25);
  if (t < 0.78) return mix(c2, c3, (t - 0.50) / 0.28);
  return mix(c3, c4, (t - 0.78) / 0.22);
}

// heat-900 -> heat-700 -> heat-500 -> heat-300 -> ember
vec3 hotRamp(float t) {
  return rampOf(t,
    vec3(0.180, 0.047, 0.024),
    vec3(0.659, 0.102, 0.055),
    vec3(0.769, 0.118, 0.071),
    vec3(0.910, 0.376, 0.122),
    vec3(1.000, 0.698, 0.180));
}

// the cool end of the same journey: sage into mist
vec3 coolRamp(float t) {
  return rampOf(t,
    vec3(0.133, 0.169, 0.133),
    vec3(0.337, 0.408, 0.306),
    vec3(0.541, 0.612, 0.478),
    vec3(0.812, 0.839, 0.796),
    vec3(0.949, 0.953, 0.937));
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;          // y = 0 at the bottom
  float aspect = u_res.x / max(u_res.y, 1.0);

  // rising air
  float n = fbm(vec2(uv.x * aspect * 1.7, uv.y * 2.2 - u_time * 0.045));

  // refraction: a horizontal shear that never settles
  vec2 warp = vec2(
    sin(uv.y * 24.0 + u_time * 1.45) * 0.0075 + (n - 0.5) * 0.035,
    cos(uv.x * 13.0 - u_time * 0.95) * 0.0045
  ) * u_distort;

  vec2 p = uv + warp;
  float field = fbm(vec2(p.x * aspect * 2.4, p.y * 3.1 - u_time * 0.035));

  // brightest at the bottom, where the type sits
  float grad = 1.0 - pow(clamp(p.y, 0.0, 1.0), 0.85);
  float t = clamp(grad * 0.72 + field * 0.46, 0.0, 1.0);

  vec3 col = mix(hotRamp(t), coolRamp(t), u_cool);

  float bloom = smoothstep(0.78, 0.0, length((uv - vec2(0.42, 0.24)) * vec2(aspect, 1.0)));
  col += bloom * 0.055 * (1.0 - u_cool);

  float vig = smoothstep(1.35, 0.25, length((uv - 0.5) * vec2(aspect, 1.0)));
  col *= mix(0.87, 1.0, vig);

  // grain, to break banding across a wide gradient
  col += (hash(gl_FragCoord.xy * 0.37 + u_time) - 0.5) * 0.012;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error("heat-field shader:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export function initHeatField(canvas, options = {}) {
  const distort = options.distort ?? 0.1; // D21: built at 10, adjustable
  const gl =
    canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" }) ||
    canvas.getContext("experimental-webgl", { antialias: false, alpha: false });

  if (!gl) {
    // CSS gradient fallback, declared in Hero.astro
    canvas.parentElement?.classList.add("no-webgl");
    return { setCool() {}, destroy() {} };
  }

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) {
    canvas.parentElement?.classList.add("no-webgl");
    return { setCool() {}, destroy() {} };
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error("heat-field link:", gl.getProgramInfoLog(prog));
    canvas.parentElement?.classList.add("no-webgl");
    return { setCool() {}, destroy() {} };
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "u_res");
  const uTime = gl.getUniformLocation(prog, "u_time");
  const uCool = gl.getUniformLocation(prog, "u_cool");
  const uDistort = gl.getUniformLocation(prog, "u_distort");

  let cool = 0;
  let raf = 0;
  let running = false;
  let visible = true;
  const start = performance.now();

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function frame(now) {
    resize();
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, reduce ? 0 : (now - start) / 1000);
    gl.uniform1f(uCool, cool);
    gl.uniform1f(uDistort, reduce ? 0 : distort);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (running) raf = requestAnimationFrame(frame);
  }

  function play() {
    if (running || reduce) return;
    running = true;
    raf = requestAnimationFrame(frame);
  }
  function pause() {
    running = false;
    cancelAnimationFrame(raf);
  }

  // draw once so the first paint is complete even before animation starts
  frame(performance.now());

  if (reduce) {
    window.addEventListener("resize", () => frame(performance.now()));
  } else {
    play();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden || !visible) pause();
      else play();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          if (visible && !document.hidden) play();
          else pause();
        },
        { rootMargin: "80px" }
      ).observe(canvas);
    }
  }

  return {
    setCool(v) {
      cool = Math.min(1, Math.max(0, v));
      if (reduce) frame(performance.now());
    },
    destroy: pause,
  };
}
