"use client";

import { useEffect, useRef } from "react";
import lanes from "./lanes.json";

const WIDTH = 2000, HEIGHT = 720;
const BRASS = { lane: "#d9a45b", wake: "#fff4dc" };
const SLATE = { lane: "#78a0be", wake: "#9db4c4" };
type Lane = [weight: number, x: number[], y: number[], halfWidth: number[]];
type Point = { x: number; y: number; radius: number };

function waypoints([, xs, ys, widths]: Lane): Point[] {
  const points = xs.map((x, i) => ({ x: x * WIDTH, y: ys[i] * HEIGHT, radius: widths[i] * WIDTH }));
  // Keep long open-water legs from pulling the spline out of narrow straits.
  // Add a shoulder on the approach and departure, without repeating a knot.
  return points.flatMap((p, i) => {
    const q = points[i + 1];
    if (!q) return [p];
    const length = Math.hypot(q.x - p.x, q.y - p.y);
    if (length < 26) return [p];
    const between = (t: number) => ({
      x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t,
      radius: p.radius + (q.radius - p.radius) * t,
    });
    const leg = [p];
    if (p.radius < 1) leg.push(between(12 / length));
    if (q.radius < 1) leg.push(between(1 - 12 / length));
    return leg;
  });
}

// Keep the same exposure on resize and in the reduced-motion still.
function randomSource(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// A bounded bell curve. Independent samples at every waypoint would braid
// the currents, so let the cross-track displacement drift slowly instead.
function normal(random: () => number) {
  return (random() + random() + random() + random() - 2) * 1.73;
}

// A few routes double back. Check after offsetting, since a wide lane can
// create another hairpin on the inside of a bend at a tightly spaced port.
function removeHairpins(points: { x: number; y: number }[]) {
  const clean: typeof points = [];
  for (const p of points) {
    while (clean.length >= 2) {
      const a = clean[clean.length - 2], b = clean[clean.length - 1];
      const dx = b.x - a.x, dy = b.y - a.y;
      const first = Math.hypot(dx, dy), next = Math.hypot(p.x - b.x, p.y - b.y);
      const dot = dx * (p.x - b.x) + dy * (p.y - b.y);
      // Shorter legs need a gentler change in heading.
      const minCosine = Math.max(-.45, 1 - Math.min(first, next) / 15);
      if (dot > minCosine * first * next) break;
      clean.pop();
    }
    clean.push(p);
  }
  return clean;
}

// Offset the control polygon, then round it with a cubic B-spline. Adjacent
// spans share position, tangent and curvature even at tightly packed ports.
function track(points: Point[], offset: number, random: () => number) {
  let drift = normal(random);
  const last = points.length - 1;
  const controls = removeHairpins(points.map(({ x, y, radius }, i) => {
    const a = points[Math.max(0, i - 1)], b = points[Math.min(last, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y;
    drift = .78 * drift + .62 * normal(random);
    const shift = (offset + drift * .52) * radius / (Math.hypot(dx, dy) || 1);
    const ease = i === 0 || i === last ? 0 : .065;
    return {
      x: x + ease * (a.x + b.x - 2*x) - dy * shift,
      y: y + ease * (a.y + b.y - 2*y) + dx * shift,
    };
  }));
  const at = (i: number) => controls[Math.max(0, Math.min(controls.length - 1, i))];
  let { x, y } = at(0);

  // Convert each span to a cubic Bezier and sample every two map units.
  // The light field and the moving vessels share these arc-length samples.
  const samples = [x, y];
  let remaining = 2;
  for (let i = -1; i < controls.length; i++) {
    const b = at(i), c = at(i + 1), d = at(i + 2);
    const x1 = (2*b.x + c.x)/3, y1 = (2*b.y + c.y)/3;
    const x2 = (b.x + 2*c.x)/3, y2 = (b.y + 2*c.y)/3;
    const x3 = (b.x + 4*c.x + d.x)/6, y3 = (b.y + 4*c.y + d.y)/6;
    const x0 = x, y0 = y;
    const steps = Math.max(12, Math.ceil(Math.hypot(x3 - x, y3 - y) / 3));
    for (let j = 1; j <= steps; j++) {
      const t = j / steps, u = 1 - t;
      const nx = u*u*u*x0 + 3*u*t*(u*x1 + t*x2) + t*t*t*x3;
      const ny = u*u*u*y0 + 3*u*t*(u*y1 + t*y2) + t*t*t*y3;
      const dx = nx - x, dy = ny - y, length = Math.hypot(dx, dy);
      for (; remaining <= length; remaining += 2) {
        samples.push(x + dx * remaining / length, y + dy * remaining / length);
      }
      remaining -= length;
      x = nx;
      y = ny;
    }
  }
  return new Float32Array(samples);
}

function beacon({ lane, wake }: typeof BRASS) {
  const light = document.createElement("canvas");
  light.width = light.height = 48;
  const ctx = light.getContext("2d")!;
  const glow = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  glow.addColorStop(0, wake);
  glow.addColorStop(.12, lane + "d9");
  glow.addColorStop(.34, lane + "40");
  glow.addColorStop(1, lane + "00");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 48, 48);
  return light;
}

function fleet() {
  const warm = beacon(BRASS), cool = beacon(SLATE);
  const random = randomSource(193);
  return (lanes as Lane[]).flatMap(lane => {
    const points = waypoints(lane);
    const count = Math.ceil(lane[0] / 18);
    return Array.from({ length: count }, (_, i) => {
      const gold = lane[0] >= 40 && i % 3 !== 2;
      const offset = normal(random) * (gold ? .68 : 1.32);
      const path = track(points, offset, random);
      return {
        path, gold, points, major: lane[0] >= 40,
        position: random() * (path.length / 2 - 1),
        direction: random() < .5 ? -1 : 1, tail: 7 + Math.floor(random() * 12),
        speed: 4 + random() * 6, opacity: (.42 + random() * .56) * (gold ? 1 : .68),
        light: gold ? warm : cool, palette: gold ? BRASS : SLATE,
      };
    });
  });
}

type Fleet = ReturnType<typeof fleet>;

// Keep each gradient local to its tip. A single gradient across the route
// would also fade the middle of a strand that doubles back.
function paintStrand(ctx: CanvasRenderingContext2D, glow: CanvasRenderingContext2D,
  path: Float32Array, color: string, core: boolean, strength: number) {
  const end = path.length / 2 - 1;
  const fade = Math.min(22, Math.floor(end / 2));
  if (!fade) return;
  ctx.lineWidth = core ? .94 : .56;
  ctx.globalAlpha = strength * (core ? .22 : .086);
  glow.globalAlpha = strength * .14;

  function ramp(tip: number, inner: number) {
    const gradient = ctx.createLinearGradient(path[2*tip], path[2*tip + 1], path[2*inner], path[2*inner + 1]);
    gradient.addColorStop(0, color + "00");
    gradient.addColorStop(.25, color + "26");
    gradient.addColorStop(.75, color + "d9");
    gradient.addColorStop(1, color);
    return gradient;
  }

  function section(from: number, to: number, style: string | CanvasGradient) {
    if (from === to) return;
    const curve = new Path2D();
    curve.moveTo(path[2*from], path[2*from + 1]);
    for (let j = from + 1; j <= to; j++) curve.lineTo(path[2*j], path[2*j + 1]);
    ctx.strokeStyle = glow.strokeStyle = style;
    ctx.stroke(curve);
    if (core) glow.stroke(curve);
  }
  section(0, fade, ramp(0, fade));
  section(fade, end - fade, color);
  section(end - fade, end, ramp(end, end - fade));
}

// Endpoints form small, irregular groups of harbour lights. Their extent
// and exposure follow the traffic converging there, even in a still frame.
function harbours(ctx: CanvasRenderingContext2D) {
  const random = randomSource(807);
  const ports = new Map<number, { x: number; y: number; traffic: number }>();
  for (const [weight, xs, ys] of lanes as Lane[]) {
    for (const i of [0, xs.length - 1]) {
      const x = xs[i] * WIDTH, y = ys[i] * HEIGHT;
      const key = Math.round(x) + WIDTH * Math.round(y);
      const traffic = weight + (ports.get(key)?.traffic ?? 0);
      ports.set(key, { x, y, traffic });
    }
  }
  const amber = beacon(BRASS);
  for (const { x, y, traffic } of ports.values()) {
    const heat = Math.min(1, Math.sqrt(traffic / 420));
    const radius = 39 * heat;
    ctx.globalAlpha = heat * .26;
    ctx.drawImage(amber, x - radius, y - radius, 2 * radius, 2 * radius);
    for (let i = 0; i < 16 * heat; i++) {
      const cx = x + normal(random) * 9 * heat, cy = y + normal(random) * 7 * heat;
      for (let j = 0; j < 14; j++) {
        const size = .82 + random() ** 4 * 2.4;
        ctx.globalAlpha = heat * (.19 + random() * .72);
        ctx.drawImage(amber, cx + normal(random) * 3, cy + normal(random) * 2.5, size, size);
      }
    }
  }
}

// Cache the light field on its own canvas. Only the wakes repaint in motion.
function paint(ctx: CanvasRenderingContext2D, ships: Fleet) {
  const random = randomSource(431);
  const light = document.createElement("canvas");
  light.width = WIDTH / 2;
  light.height = HEIGHT / 2;
  const glow = light.getContext("2d")!;
  glow.scale(.5, .5);
  glow.lineWidth = 6;
  glow.lineJoin = "round";
  ctx.lineCap = "butt";
  ctx.globalCompositeOperation = "source-over";
  // Expose cool, diffuse ocean traffic first, then the warmer trade routes.
  for (const warm of [false, true]) {
    for (const { path, points, gold, major } of ships) {
      if (path.length < 18) continue;
      const strength = Math.min(1, path.length / 180);
      for (let i = 0; i < 10; i++) {
        const brass = i === 0 ? gold : major && i % 2 === 0;
        if (brass !== warm) continue;
        const offset = normal(random) * (brass ? .90 : 1.68);
        const thread = i === 0 ? path : track(points, offset, random);
        const color = (brass ? BRASS : SLATE).lane;
        const exposure = strength * (brass ? 1 : .66) * (.32 + random() * 1.18);
        paintStrand(ctx, glow, thread, color, i === 0, exposure);
      }
    }
  }

  ctx.globalCompositeOperation = "lighter";
  const passes = "filter" in ctx ? [[2, .56], [9, .34], [26, .18]] : [[0, .45]];
  for (const [radius, opacity] of passes) {
    ctx.filter = `blur(${radius * ctx.canvas.width / WIDTH}px)`;
    ctx.globalAlpha = opacity;
    ctx.drawImage(light, 0, 0, WIDTH, HEIGHT);
  }
  ctx.filter = "none";
  harbours(ctx);
}

function draw(ctx: CanvasRenderingContext2D, ships: Fleet, dt: number, left: number, right: number) {
  for (const ship of ships) {
    const { path, direction, speed } = ship;
    const end = path.length / 2 - 1;
    if (end < 1) continue;
    ship.position = (ship.position + direction * dt * speed + end) % end;
    const index = Math.floor(ship.position), t = ship.position - index;
    const i = index * 2;
    const x = path[i] + t * (path[i+2] - path[i]);
    if (x < left || x > right) continue;
    const y = path[i+1] + t * (path[i+3] - path[i+1]);
    const fade = Math.min(1, ship.position / 24, (end - ship.position) / 24);

    // One continuous wake. Its half-width falls quadratically astern.
    const length = Math.min(ship.tail, direction > 0 ? index : end - index - 1);
    ctx.globalAlpha = ship.opacity * fade * fade * (3 - 2 * fade);
    ctx.fillStyle = ship.palette.wake;
    ctx.beginPath();
    for (let side = -1; side <= 1; side += 2) {
      for (let n = 0; n <= length; n++) {
        const k = side < 0 ? n : length - n;
        const j = i - 2 * k * direction;
        const dx = path[j+2] - path[j], dy = path[j+3] - path[j+1];
        const spread = side * .45 * (1 - k / (length || 1)) ** 2;
        ctx.lineTo(path[j] + t * dx - dy * spread, path[j+1] + t * dy + dx * spread);
      }
    }
    ctx.fill();
    ctx.drawImage(ship.light, x - 8, y - 8, 16, 16);
  }
}

export default function Trails() {
  const bandRef = useRef<HTMLDivElement>(null);
  const lanesRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const band = bandRef.current, canvas = canvasRef.current;
    const background = lanesRef.current?.getContext("2d");
    const ctx = canvas?.getContext("2d");
    if (!band || !canvas || !background || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ships: Fleet = [];
    let left = 0, right = WIDTH;
    let visible = false, last = 0, raf = 0;

    const frame = (now: number) => {
      const dt = last ? Math.min(.06, (now - last) / 1000) : 0;
      last = now;
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      draw(ctx, ships, dt, left, right);
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      if (!visible || document.hidden || reduce.matches) {
        cancelAnimationFrame(raf);
        raf = last = 0;
      } else if (!raf && ships.length) {
        raf = requestAnimationFrame(frame);
      }
    };

    const render = () => {
      // Skip ships outside the closing band, leaving space for their wakes.
      const rect = canvas.getBoundingClientRect();
      left = -rect.left * WIDTH / rect.width - 46;
      right = (window.innerWidth - rect.left) * WIDTH / rect.width + 46;
      const ratio = Math.min(window.devicePixelRatio, 2, 4800 / rect.width);
      const width = Math.round(rect.width * ratio);
      const height = Math.round(rect.height * ratio);
      if (!width || !height) return;
      if (ships.length && width === canvas.width && height === canvas.height) return;
      if (!ships.length) ships = fleet();
      for (const layer of [background, ctx]) {
        layer.canvas.width = width;
        layer.canvas.height = height;
        layer.setTransform(width / WIDTH, 0, 0, height / HEIGHT, 0, 0);
        layer.globalCompositeOperation = "lighter";
        layer.lineCap = layer.lineJoin = "round";
      }
      paint(background, ships);
      draw(ctx, ships, 0, left, right);
    };
    const resize = new ResizeObserver(() => {
      if (visible) {
        render();
        sync();
      }
    });
    // Prepare the static exposure just before it scrolls into view.
    const prepare = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      render();
      prepare.disconnect();
    }, { rootMargin: "400px" });
    prepare.observe(band);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) render();
      sync();
    });
    resize.observe(canvas);
    resize.observe(band);
    observer.observe(band);
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      prepare.disconnect();
      observer.disconnect();
      resize.disconnect();
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={bandRef} className="trails" aria-hidden="true">
      <div>
        <canvas ref={lanesRef} />
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
