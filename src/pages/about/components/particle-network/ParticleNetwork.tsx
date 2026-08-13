import React, { useEffect, useRef } from "react";
import { useScroll, useSpring } from "framer-motion";
import styles from "./ParticleNetwork.module.css";
interface NodeState {
  x: number;
  y: number;
  radius: number;
  color: string;
  glowColor: string;
  opacity: number;
  isHub: boolean;
}

interface Node {
  id: number;
  stateA: NodeState;
  stateB: NodeState;
  phase: number;
}

interface Edge {
  from: number;
  to: number;
}

const COLORS_B = {
  blue: ["#1769FF", "#2166FF", "#2864FF"],
  orange: ["#FF641F", "#FF7626"],
  yellow: ["#FFC43D", "#FFB91F"],
  purple: ["#8274FF", "#7565FF"],
};

const COLORS_A = {
  blue: "#146BFF",
  blueGlow: "rgba(20, 107, 255, 0.4)",
};

const getRGBA = (hex: string, a: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerpColor = (c1: string, c2: string, t: number) => {
  const r1 = parseInt(c1.slice(1, 3), 16);
  const g1 = parseInt(c1.slice(3, 5), 16);
  const b1 = parseInt(c1.slice(5, 7), 16);
  const r2 = parseInt(c2.slice(1, 3), 16);
  const g2 = parseInt(c2.slice(3, 5), 16);
  const b2 = parseInt(c2.slice(5, 7), 16);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `rgb(${r}, ${g}, ${b})`;
};

export const ParticleNetwork: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const edgesARef = useRef<Edge[]>([]);
  const edgesBRef = useRef<Edge[]>([]);
  const animationFrameId = useRef<number>(0);

  // Interaction tracking
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const scrollVelocityRef = useRef(0);
  const lastScrollPos = useRef(0);
  const lastTime = useRef(0);
  const interactionOffsets = useRef<{ x: number; y: number; scale: number; glow: number }[]>([]);
  const reorganizationTimer = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const init = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width * dpr;
      height = rect.height * dpr;
      canvas.width = width;
      canvas.height = height;

      const nodeCount = 120;
      const nodes: Node[] = [];
      const offsets: { x: number; y: number; scale: number; glow: number }[] = [];
      const isMobile = window.innerWidth <= 768;

      const centerX = width * 0.75;
      const centerY = height * 0.5;

      // --- STATE A GENERATION (Radial) ---
      for (let i = 0; i < nodeCount; i++) {
        let x, y, radius, isHub = false;
        if (i === 0) {
          x = centerX;
          y = centerY;
          radius = 35 * dpr;
          isHub = true;
        } else {
          const angle = Math.random() * Math.PI * 2;
          const dist = (50 + Math.pow(Math.random(), 1.5) * 350) * dpr;
          x = centerX + Math.cos(angle) * dist;
          y = centerY + Math.sin(angle) * dist;
          radius = (2 + Math.random() * 8) * dpr;
        }

        nodes.push({
          id: i,
          phase: Math.random() * Math.PI * 2,
          stateA: {
            x, y, radius, isHub,
            color: COLORS_A.blue,
            glowColor: COLORS_A.blueGlow,
            opacity: isHub ? 1 : 0.4 + Math.random() * 0.4,
          },
          stateB: { x: 0, y: 0, radius: 0, color: "", glowColor: "", opacity: 0, isHub: false } // Will fill below
        });
      }

      // --- STATE B GENERATION (Distributed Clusters) ---
      const clusterCount = isMobile ? 4 : 8;
      const clusters: { x: number; y: number }[] = [];
      const areaStartX = width * (isMobile ? 0.1 : 0.55);
      const areaWidth = width * (isMobile ? 0.8 : 0.4);

      for (let i = 0; i < clusterCount; i++) {
        clusters.push({
          x: areaStartX + Math.random() * areaWidth,
          y: height * 0.1 + Math.random() * (height * 0.8),
        });
      }

      const heroNodeIndices = new Set<number>();
      while (heroNodeIndices.size < (isMobile ? 3 : 7)) {
        heroNodeIndices.add(Math.floor(Math.random() * nodeCount));
      }

      nodes.forEach((node, i) => {
        const cluster = clusters[i % clusterCount];
        const offsetX = (Math.random() - 0.5) * (areaWidth * 0.5);
        const offsetY = (Math.random() - 0.5) * (height * 0.4);

        let radius;
        if (heroNodeIndices.has(i)) {
          radius = (20 + Math.random() * 10) * dpr;
        } else {
          const r = Math.random();
          if (r > 0.9) radius = (12 + Math.random() * 8) * dpr;
          else if (r > 0.7) radius = (7 + Math.random() * 5) * dpr;
          else if (r > 0.4) radius = (4 + Math.random() * 3) * dpr;
          else radius = (2 + Math.random() * 2) * dpr;
        }

        const colorRand = Math.random();
        let color, glowColor;
        if (colorRand > 0.9) {
          color = COLORS_B.orange[Math.floor(Math.random() * COLORS_B.orange.length)];
          glowColor = getRGBA(color, 0.6);
        } else if (colorRand > 0.8) {
          color = COLORS_B.yellow[Math.floor(Math.random() * COLORS_B.yellow.length)];
          glowColor = getRGBA(color, 0.6);
        } else if (colorRand > 0.7) {
          color = COLORS_B.purple[Math.floor(Math.random() * COLORS_B.purple.length)];
          glowColor = getRGBA(color, 0.6);
        } else {
          color = COLORS_B.blue[Math.floor(Math.random() * COLORS_B.blue.length)];
          glowColor = getRGBA(color, 0.6);
        }

        node.stateB = {
          x: cluster.x + offsetX,
          y: cluster.y + offsetY,
          radius,
          color,
          glowColor,
          opacity: radius > 10 * dpr ? 1 : 0.8 + Math.random() * 0.2,
          isHub: heroNodeIndices.has(i),
        };

        offsets.push({ x: 0, y: 0, scale: 1, glow: 0 });
      });

      // --- EDGES A (Radial) ---
      const edgesA: Edge[] = [];
      for (let i = 1; i < nodeCount; i++) {
        if (Math.random() > 0.3) {
          edgesA.push({ from: 0, to: i }); // Most connect to central hub
        } else {
          // Some connect to nearby nodes in radial state
          let minDist = Infinity;
          let nearest = 0;
          for (let j = 0; j < i; j++) {
             const dx = nodes[i].stateA.x - nodes[j].stateA.x;
             const dy = nodes[i].stateA.y - nodes[j].stateA.y;
             const d = dx*dx + dy*dy;
             if (d < minDist) { minDist = d; nearest = j; }
          }
          edgesA.push({ from: nearest, to: i });
        }
      }

      // --- EDGES B (Nearest Neighbor) ---
      const edgesB: Edge[] = [];
      for (let i = 0; i < nodeCount; i++) {
        const neighbors: { idx: number; dist: number }[] = [];
        for (let j = 0; j < nodeCount; j++) {
          if (i === j) continue;
          const dx = nodes[i].stateB.x - nodes[j].stateB.x;
          const dy = nodes[i].stateB.y - nodes[j].stateB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180 * dpr) {
            neighbors.push({ idx: j, dist });
          }
        }
        neighbors.sort((a, b) => a.dist - b.dist);
        const count = nodes[i].stateB.isHub ? 6 : 3;
        neighbors.slice(0, count).forEach(n => {
          if (!edgesB.some(e => (e.from === i && e.to === n.idx) || (e.from === n.idx && e.to === i))) {
            edgesB.push({ from: i, to: n.idx });
          }
        });
      }

      nodesRef.current = nodes;
      edgesARef.current = edgesA;
      edgesBRef.current = edgesB;
      interactionOffsets.current = offsets;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) * dpr,
        y: (e.clientY - rect.top) * dpr,
        active: true
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const animate = (time: number) => {
      const deltaTime = time - lastTime.current;
      lastTime.current = time;

      // Update Scroll Velocity
      const currentScroll = window.scrollY;
      const scrollDiff = currentScroll - lastScrollPos.current;
      scrollVelocityRef.current = lerp(scrollVelocityRef.current, scrollDiff, 0.1);
      lastScrollPos.current = currentScroll;

      const progress = smoothProgress.get();
      // Remap progress: 0-0.1 is stateA, 0.1-0.8 is morph, 0.8-1 is stateB
      let t = 0;
      if (progress > 0.1 && progress < 0.8) {
        t = (progress - 0.1) / 0.7;
      } else if (progress >= 0.8) {
        t = 1;
      }

      // Easing
      t = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      ctx.clearRect(0, 0, width, height);

      const nodes = nodesRef.current;
      const offsets = interactionOffsets.current;
      if (nodes.length === 0) return;

      // Handle subtle reorganization
      reorganizationTimer.current += deltaTime;
      if (reorganizationTimer.current > 5000 && Math.random() > 0.95) {
        reorganizationTimer.current = 0;
        // Subtle drift in stateB targets
        nodes.forEach(node => {
          if (!node.stateB.isHub) {
            node.stateB.x += (Math.random() - 0.5) * 20 * dpr;
            node.stateB.y += (Math.random() - 0.5) * 20 * dpr;
          }
        });
      }

      const currentNodes = nodes.map((node, i) => {
        const drift = Math.sin(time * 0.001 + node.phase) * 10 * dpr * (1 - t);
        const basePos = {
          x: lerp(node.stateA.x, node.stateB.x, t) + drift,
          y: lerp(node.stateA.y, node.stateB.y, t) + drift
        };

        // Interaction Logic
        const offset = offsets[i];
        const dx = basePos.x + offset.x - mouseRef.current.x;
        const dy = basePos.y + offset.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const interactionRadius = 250 * dpr;

        let targetOffsetX = 0;
        let targetOffsetY = 0;
        let targetScale = 1;
        let targetGlow = 0;

        if (mouseRef.current.active && dist < interactionRadius) {
          const power = (1 - dist / interactionRadius);
          // Repulsion
          const repelForce = power * 40 * dpr;
          targetOffsetX = (dx / dist) * repelForce;
          targetOffsetY = (dy / dist) * repelForce;

          // Attraction for small nodes
          if (!node.stateB.isHub && node.stateB.radius < 6 * dpr && dist < 100 * dpr) {
            const attractPower = (1 - dist / (100 * dpr));
            targetOffsetX -= (dx / dist) * attractPower * 20 * dpr;
            targetOffsetY -= (dy / dist) * attractPower * 20 * dpr;
          }

          targetScale = 1 + power * 0.35;
          targetGlow = power;
        }

        // Apply Scroll Momentum
        targetOffsetY += scrollVelocityRef.current * 0.5;

        // Smoothly interpolate offsets
        offset.x = lerp(offset.x, targetOffsetX, 0.1);
        offset.y = lerp(offset.y, targetOffsetY, 0.1);
        offset.scale = lerp(offset.scale, targetScale, 0.1);
        offset.glow = lerp(offset.glow, targetGlow, 0.1);

        return {
          x: basePos.x + offset.x,
          y: basePos.y + offset.y,
          radius: lerp(node.stateA.radius, node.stateB.radius, t) * offset.scale,
          color: node.stateB.color ? lerpColor(node.stateA.color, node.stateB.color, t) : node.stateA.color,
          opacity: lerp(node.stateA.opacity, node.stateB.opacity, t),
          isHub: t > 0.5 ? node.stateB.isHub : node.stateA.isHub,
          glow: offset.glow,
          id: node.id
        };
      });

      // Draw Edges
      ctx.lineCap = "round";

      // Edges A (fade out)
      if (t < 1) {
        ctx.globalAlpha = 1 - t;
        edgesARef.current.forEach(edge => {
          const n1 = currentNodes[edge.from];
          const n2 = currentNodes[edge.to];
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = getRGBA(COLORS_A.blue, 0.3);
          ctx.lineWidth = 1 * dpr;
          ctx.stroke();
        });
      }

      // Edges B (fade in)
      if (t > 0) {
        ctx.globalAlpha = t;
        edgesBRef.current.forEach(edge => {
          const n1 = currentNodes[edge.from];
          const n2 = currentNodes[edge.to];

          // Line response near cursor
          const midX = (n1.x + n2.x) / 2;
          const midY = (n1.y + n2.y) / 2;
          const dx = midX - mouseRef.current.x;
          const dy = midY - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const lineInteractionRadius = 200 * dpr;
          const isNearCursor = mouseRef.current.active && dist < lineInteractionRadius;
          const lineBoost = isNearCursor ? (1 - dist / lineInteractionRadius) : 0;

          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);

          const grad = ctx.createLinearGradient(n1.x, n1.y, n2.x, n2.y);
          grad.addColorStop(0, n1.color);
          grad.addColorStop(1, n2.color);
          ctx.strokeStyle = grad;

          const baseWidth = (n1.isHub || n2.isHub ? 2.5 : 1.5) * dpr;
          ctx.lineWidth = baseWidth + (lineBoost * 2 * dpr);
          ctx.globalAlpha = t * (0.4 + lineBoost * 0.6);
          ctx.stroke();
        });
      }

      ctx.globalAlpha = 1;

      // Draw Nodes
      currentNodes.forEach(node => {
        const glowAmount = node.glow;
        ctx.shadowBlur = (node.isHub ? 25 + glowAmount * 20 : 10 + glowAmount * 15) * dpr;
        ctx.shadowColor = node.color;
        ctx.globalAlpha = Math.min(1, node.opacity + glowAmount * 0.5);

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        if (node.isHub || glowAmount > 0.1) {
           ctx.beginPath();
           ctx.arc(node.x, node.y, node.radius * (1.2 + Math.sin(time * 0.003) * 0.1 + glowAmount * 0.2), 0, Math.PI * 2);
           ctx.strokeStyle = node.color;
           ctx.lineWidth = (1 + glowAmount) * dpr;
           ctx.stroke();
        }
      });

      animationFrameId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", init);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    init();
    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", init);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId.current);
    };
  }, [smoothProgress]);

  return (
    <div ref={containerRef} className={styles.container}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
};
