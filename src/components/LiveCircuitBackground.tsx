import React, { useEffect, useRef } from 'react';

interface LiveCircuitBackgroundProps {
  theme: 'light' | 'dark';
  className?: string;
}

interface GridNode {
  x: number;
  y: number;
  neighbors: number[];
}

interface CurrentPulse {
  fromIdx: number;
  toIdx: number;
  prevIdx: number;
  progress: number;
  speed: number;
  colorType: 'cobalt' | 'copper';
  trail: { x: number; y: number }[];
  maxTrail: number;
  ttl: number;
}

/**
 * Lightweight GPU-friendly HTML5 Canvas rendering precision CNC digital bus traces
 * with autonomous electrical current pulses branching randomly across nodes like a live entity.
 */
export const LiveCircuitBackground: React.FC<LiveCircuitBackgroundProps> = ({
  theme,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'light' | 'dark'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let nodes: GridNode[] = [];
    let edges: [number, number][] = [];
    let pulses: CurrentPulse[] = [];

    const buildCircuitGraph = (w: number, h: number) => {
      nodes = [];
      edges = [];
      pulses = [];

      const cell = w < 640 ? 52 : 64;
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      const indexAt = (c: number, r: number) => r * cols + c;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          nodes.push({
            x: c * cell,
            y: r * cell,
            neighbors: [],
          });
        }
      }

      const addEdge = (a: number, b: number) => {
        if (
          a < 0 ||
          b < 0 ||
          a >= nodes.length ||
          b >= nodes.length ||
          a === b
        ) {
          return;
        }
        if (!nodes[a].neighbors.includes(b)) {
          nodes[a].neighbors.push(b);
          nodes[b].neighbors.push(a);
          edges.push([a, b]);
        }
      };

      // Build organic PCB / CNC bus topology (orthogonal + occasional 45° chamfered diagonals)
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = indexAt(c, r);
          const seed = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
          const rand1 = seed - Math.floor(seed);
          const seed2 = Math.sin(c * 39.346 + r * 11.135) * 24634.6345;
          const rand2 = seed2 - Math.floor(seed2);

          if (c + 1 < cols && rand1 > 0.24) {
            addEdge(idx, indexAt(c + 1, r));
          }
          if (r + 1 < rows && rand2 > 0.28) {
            addEdge(idx, indexAt(c, r + 1));
          }
          // Subtle 45° precision chamfered bus links
          if (c + 1 < cols && r + 1 < rows && rand1 > 0.84 && rand2 > 0.55) {
            addEdge(idx, indexAt(c + 1, r + 1));
          }
        }
      }

      const activeNodes = nodes
        .map((n, i) => (n.neighbors.length > 0 ? i : -1))
        .filter((i) => i !== -1);

      const spawnPulse = (): CurrentPulse | null => {
        if (activeNodes.length === 0) return null;
        const startIdx =
          activeNodes[Math.floor(Math.random() * activeNodes.length)];
        const nbrs = nodes[startIdx].neighbors;
        const nextIdx = nbrs[Math.floor(Math.random() * nbrs.length)];
        return {
          fromIdx: startIdx,
          toIdx: nextIdx,
          prevIdx: -1,
          progress: Math.random() * 0.5,
          speed: 0.014 + Math.random() * 0.018,
          colorType: Math.random() < 0.72 ? 'cobalt' : 'copper',
          trail: [{ x: nodes[startIdx].x, y: nodes[startIdx].y }],
          maxTrail: 18 + Math.floor(Math.random() * 14),
          ttl: 260 + Math.floor(Math.random() * 340),
        };
      };

      const targetPulseCount = w < 640 ? 12 : w < 1280 ? 20 : 28;
      for (let i = 0; i < targetPulseCount; i++) {
        const p = spawnPulse();
        if (p) pulses.push(p);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildCircuitGraph(width, height);
    };

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    const drawFrame = () => {
      const isDark = themeRef.current === 'dark';
      ctx.clearRect(0, 0, width, height);

      // 1. Static etched circuit bus traces
      ctx.lineWidth = 1;
      ctx.strokeStyle = isDark
        ? 'rgba(148, 163, 184, 0.095)'
        : 'rgba(15, 38, 72, 0.09)';
      ctx.beginPath();
      for (let i = 0; i < edges.length; i++) {
        const [a, b] = edges[i];
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
      }
      ctx.stroke();

      // 2. Precision junction via dots at multi-degree nodes
      ctx.fillStyle = isDark
        ? 'rgba(148, 163, 184, 0.17)'
        : 'rgba(0, 82, 163, 0.16)';
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].neighbors.length >= 3) {
          ctx.beginPath();
          ctx.arc(nodes[i].x, nodes[i].y, 1.75, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (prefersReducedMotion) return;

      // 3. Autonomous live electrical current pulses
      const activeNodes = nodes
        .map((n, i) => (n.neighbors.length > 0 ? i : -1))
        .filter((i) => i !== -1);

      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.progress += p.speed;
        p.ttl -= 1;

        if (p.progress >= 1) {
          p.progress = 0;
          const arrived = p.toIdx;
          const nbrs = nodes[arrived]?.neighbors || [];
          // Prefer forward/branching turns over immediate U-turns
          const forward = nbrs.filter((n) => n !== p.fromIdx);
          const choices = forward.length > 0 ? forward : nbrs;

          if (p.ttl <= 0 || choices.length === 0) {
            if (activeNodes.length > 0) {
              const startIdx =
                activeNodes[Math.floor(Math.random() * activeNodes.length)];
              const startNbrs = nodes[startIdx].neighbors;
              p.fromIdx = startIdx;
              p.toIdx = startNbrs[Math.floor(Math.random() * startNbrs.length)];
              p.prevIdx = -1;
              p.progress = 0;
              p.trail = [{ x: nodes[startIdx].x, y: nodes[startIdx].y }];
              p.ttl = 260 + Math.floor(Math.random() * 340);
              p.colorType = Math.random() < 0.72 ? 'cobalt' : 'copper';
            }
          } else {
            p.prevIdx = p.fromIdx;
            p.fromIdx = arrived;
            p.toIdx = choices[Math.floor(Math.random() * choices.length)];
          }
        }

        const fromNode = nodes[p.fromIdx];
        const toNode = nodes[p.toIdx];
        if (!fromNode || !toNode) continue;

        const cx = fromNode.x + (toNode.x - fromNode.x) * p.progress;
        const cy = fromNode.y + (toNode.y - fromNode.y) * p.progress;

        p.trail.push({ x: cx, y: cy });
        if (p.trail.length > p.maxTrail) {
          p.trail.shift();
        }

        const rgb =
          p.colorType === 'cobalt'
            ? isDark
              ? '59, 139, 255'
              : '0, 82, 163'
            : isDark
            ? '229, 155, 73'
            : '200, 109, 31';

        // Draw smooth tapered current tail
        if (p.trail.length > 1) {
          for (let t = 1; t < p.trail.length; t++) {
            const ratio = t / p.trail.length;
            const alpha = ratio * (isDark ? 0.72 : 0.58);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.2 + ratio * 1.4;
            ctx.beginPath();
            ctx.moveTo(p.trail[t - 1].x, p.trail[t - 1].y);
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
            ctx.stroke();
          }
        }

        // Luminous leading spark head
        const glowRadius = isDark ? 8 : 7;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
        grad.addColorStop(0, `rgba(${rgb}, ${isDark ? 0.95 : 0.85})`);
        grad.addColorStop(0.4, `rgba(${rgb}, ${isDark ? 0.4 : 0.32})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? '#ffffff' : `rgba(${rgb}, 0.95)`;
        ctx.beginPath();
        ctx.arc(cx, cy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!document.hidden) {
        drawFrame();
      }
      animId = window.requestAnimationFrame(tick);
    };

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      animId = window.requestAnimationFrame(tick);
    }

    return () => {
      ro.disconnect();
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};
