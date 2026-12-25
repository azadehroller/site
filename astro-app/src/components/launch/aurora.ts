/**
 * Moving blue glow behind the Launch Hero: the WebGL shader of the live
 * product launch pages, without live's extra library. Decorative: with no
 * WebGL2 the hero keeps its white background, and with reduced motion one
 * still frame is drawn.
 */
const VERTEX = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

/** Live colours: #0960F6 on the left to #38F6FF on the right, 75% opacity. */
const FRAGMENT = `#version 300 es
precision highp float;
uniform float uTime;
uniform vec2 uResolution;
out vec4 fragColor;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 colour = mix(vec3(0.035294, 0.376471, 0.964706), vec3(0.219608, 0.964706, 1.0), uv.x);
  float wave = exp(snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5);
  float intensity = 0.4 * ((1.0 - uv.y) * 2.0 - wave + 0.2);
  float alpha = smoothstep(-0.05, 0.45, intensity) * 0.75;
  fragColor = vec4(colour * alpha, alpha);
}`;

/** Live: seconds since the page opened, halved. */
const TIME_SCALE = 0.0005;

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Draws on `canvas` until the returned function is called. */
export function startAurora(canvas: HTMLCanvasElement): () => void {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true });
  const program = gl && createProgram(gl);
  if (!gl || !program) return () => {};

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const time = gl.getUniformLocation(program, 'uTime');
  const resolution = gl.getUniformLocation(program, 'uResolution');

  const start = performance.now();
  const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;
  let isVisible = true;

  const draw = (now: number) => {
    gl.uniform1f(time, (now - start) * TIME_SCALE);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = (now: number) => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (isStill) draw(start);
    else if (isVisible) frame = requestAnimationFrame(loop);
  };

  const sizeObserver = new ResizeObserver(() => {
    canvas.width = Math.max(1, canvas.clientWidth);
    canvas.height = Math.max(1, canvas.clientHeight);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    draw(isStill ? start : performance.now());
  });
  sizeObserver.observe(canvas);

  // Nothing to draw while the hero is scrolled out of view.
  const viewObserver = new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? true;
    update();
  });
  viewObserver.observe(canvas);

  return () => {
    cancelAnimationFrame(frame);
    sizeObserver.disconnect();
    viewObserver.disconnect();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}
