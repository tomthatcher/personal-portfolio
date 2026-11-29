// Nested double-chevron flow along SVG polylines — the same geometry as the
// index map's kinetic arrows (synchronised per segment, clipped at corners).
type Pt = [number, number];

export interface ChevronTrack {
  points: Pt[];
  dir?: 1 | -1;       // 1 = flow from first point to last
  group: SVGGElement; // chevrons are appended here (above the track stroke)
}

interface Options {
  spacing?: number;
  pad?: number;
  wing?: number;
  alpha?: number;
  rear?: number;
  speed?: number;
  width?: number;
}

const NS = 'http://www.w3.org/2000/svg';

export function animateChevrons(tracks: ChevronTrack[], opts: Options = {}) {
  const { spacing = 90, pad = 12, wing = 7, alpha = 0.75, rear = 2, speed = 0.35, width = 1.4 } = opts;

  const pool: {
    el: SVGPathElement; p1: Pt; dx: number; dy: number; len: number;
    angle: number; dir: number; startDist: number; j: number;
  }[] = [];

  tracks.forEach(({ points, dir = 1, group }) => {
    const segs = points.slice(0, -1).map((p1, i) => {
      const p2 = points[i + 1];
      const dx = p2[0] - p1[0];
      const dy = p2[1] - p1[1];
      return { p1, dx, dy, len: Math.hypot(dx, dy), angle: Math.atan2(dy, dx), startDist: 0 };
    });

    let acc = 0;
    const order = dir === 1 ? segs : [...segs].reverse();
    order.forEach(s => { s.startDist = acc; acc += s.len; });

    segs.forEach(s => {
      const angle = dir === 1 ? s.angle : s.angle + Math.PI;
      const count = Math.ceil(s.len / spacing) + 1;
      for (let j = 0; j < count; j++) {
        const el = document.createElementNS(NS, 'path');
        el.setAttribute('class', 'track-chevron');
        el.setAttribute('stroke-width', String(width));
        group.appendChild(el);
        pool.push({ el, ...s, angle, dir, j });
      }
    });
  });

  const render = (scroll: number) => {
    for (const a of pool) {
      let base = (scroll - a.startDist) % spacing;
      if (base < 0) base += spacing;
      const d = base + a.j * spacing;
      if (d < pad || d > a.len - pad) {
        a.el.setAttribute('d', '');
        continue;
      }
      const local = a.dir === 1 ? d : a.len - d;
      const x = a.p1[0] + (a.dx * local) / a.len;
      const y = a.p1[1] + (a.dy * local) / a.len;
      const chevron = (cx: number, cy: number) =>
        `M${cx - wing * Math.cos(a.angle + alpha)},${cy - wing * Math.sin(a.angle + alpha)}` +
        `L${cx},${cy}` +
        `L${cx - wing * Math.cos(a.angle - alpha)},${cy - wing * Math.sin(a.angle - alpha)}`;
      const rx = x - rear * Math.cos(a.angle);
      const ry = y - rear * Math.sin(a.angle);
      a.el.setAttribute('d', chevron(x, y) + chevron(rx, ry));
    }
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    render(spacing / 2);
    return;
  }

  let scroll = 0;
  const tick = () => {
    scroll += speed;
    render(scroll);
    requestAnimationFrame(tick);
  };
  tick();
}
