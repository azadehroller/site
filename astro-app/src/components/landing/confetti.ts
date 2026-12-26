/**
 * The confetti burst of live's 2025 roll-up: blue, red and yellow paper that
 * drifts down over the page for a few seconds. One canvas above the page,
 * removed when the last piece is gone. Nothing runs with reduced motion.
 */
const COLOURS = ['#0960f6', '#ff290c', '#ffd500'];
const LAUNCH_MS = 1000;
const LIFE = 250;

interface Piece {
  x: number;
  y: number;
  angle: number;
  velocity: number;
  wobble: number;
  wobbleSpeed: number;
  tilt: number;
  colour: string;
  round: boolean;
  tick: number;
}

const radians = (degrees: number) => (degrees * Math.PI) / 180;

function piece(xFrom: number, xRange: number, spread: number, velocity: number): Piece {
  return {
    x: window.innerWidth * (xFrom + Math.random() * xRange),
    y: window.innerHeight * (0.5 + Math.random() * 0.3),
    angle: radians(-90 + (Math.random() - 0.5) * spread),
    velocity: velocity * (0.5 + Math.random()),
    wobble: Math.random() * 10,
    wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
    tilt: radians((Math.random() * 0.5 + 0.25) * 180),
    colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
    round: Math.random() < 0.5,
    tick: 0,
  };
}

function draw(context: CanvasRenderingContext2D, item: Piece) {
  item.x += Math.cos(item.angle) * item.velocity;
  item.y += Math.sin(item.angle) * item.velocity + 0.9;
  item.velocity *= 0.9;
  item.wobble += item.wobbleSpeed;
  item.tilt += 0.1;
  item.tick += 1;

  const random = Math.random() + 2;
  const wobbleX = item.x + 10 * Math.cos(item.wobble);
  const wobbleY = item.y + 10 * Math.sin(item.wobble);
  const x1 = item.x + random * Math.cos(item.tilt);
  const y1 = item.y + random * Math.sin(item.tilt);
  const x2 = wobbleX + random * Math.cos(item.tilt);
  const y2 = wobbleY + random * Math.sin(item.tilt);

  context.globalAlpha = Math.max(0, 1 - item.tick / LIFE);
  context.fillStyle = item.colour;
  context.beginPath();
  if (item.round) {
    context.ellipse(item.x, item.y, Math.abs(x2 - x1) * 0.6, Math.abs(y2 - y1) * 0.6, (Math.PI / 10) * item.wobble, 0, 2 * Math.PI);
  } else {
    context.moveTo(item.x, item.y);
    context.lineTo(wobbleX, y1);
    context.lineTo(x2, y2);
    context.lineTo(x1, wobbleY);
    context.closePath();
  }
  context.fill();
}

let running: AbortController | null = null;

/** Starts a burst that ends by itself or when `signal` aborts. */
export function launchConfetti(signal: AbortSignal): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || running || signal.aborted) return;

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const own = new AbortController();
  running = own;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;inline-size:100%;block-size:100%;pointer-events:none;z-index:100';
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize, { signal: own.signal });
  document.body.append(canvas);

  const stop = () => {
    own.abort();
    canvas.remove();
    if (running === own) running = null;
  };
  signal.addEventListener('abort', stop, { signal: own.signal });

  let pieces: Piece[] = [];
  const end = performance.now() + LAUNCH_MS;

  const frame = (now: number) => {
    if (own.signal.aborted) return;
    if (now < end) {
      for (let count = 0; count < 2; count += 1) {
        pieces.push(piece(0, 0.3, 80, 12), piece(0.7, 0.3, 80, 12));
      }
      pieces.push(piece(0.3, 0.4, 120, 10));
    }
    context.clearRect(0, 0, canvas.width, canvas.height);
    pieces = pieces.filter((item) => item.tick < LIFE);
    pieces.forEach((item) => draw(context, item));
    if (pieces.length > 0 || now < end) requestAnimationFrame(frame);
    else stop();
  };
  requestAnimationFrame(frame);
}
