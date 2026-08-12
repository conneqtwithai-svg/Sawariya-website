import React, { useEffect, useRef, useMemo } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import styles from './AboutHero.module.css';
import SSELogo from '../../../../assets/images/SSEWHITE.svg';

interface Ray {
  angle: number;
  length: number;
  thickness: number;
  opacity: number;
  speed: number;
  phase: number;
  colorType: 'blue' | 'violet' | 'white';
}

export const SSERayField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  const interactionStrength = useMotionValue(0);
  const springStrength = useSpring(interactionStrength, { stiffness: 40, damping: 20 });

  // Logo Scale based on interaction
  const logoScale = useTransform(springStrength, [0, 1], [1, 1.04]);

  const rayCount = 350;
  const rays = useMemo(() => {
    const r: Ray[] = [];
    for (let i = 0; i < rayCount; i++) {
      const rand = Math.random();
      r.push({
        angle: (i / rayCount) * Math.PI * 2,
        length: 0.5 + Math.random() * 0.5,
        thickness: 0.4 + Math.random() * 1.2,
        opacity: 0.08 + Math.random() * 0.35,
        speed: 0.002 + Math.random() * 0.004,
        phase: Math.random() * Math.PI * 2,
        colorType: rand > 0.8 ? 'white' : rand > 0.4 ? 'violet' : 'blue',
      });
    }
    return r;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      time += 0.008;
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      const centerX = width / 2;
      const centerY = height / 2;
      const maxRadius = Math.min(width, height) * 0.48;

      ctx.clearRect(0, 0, width, height);

      const sX = springX.get();
      const sY = springY.get();
      const strength = springStrength.get();

      rays.forEach((ray) => {
        const breathing = Math.sin(time * 0.4 + ray.phase) * 0.06;
        const currentLength = maxRadius * (ray.length + breathing) * (1 + strength * 0.35);
        const currentOpacity = (ray.opacity + strength * 0.45) * (0.4 + 0.6 * Math.sin(time * 0.25 + ray.phase));

        // Calculate bend toward cursor
        let targetAngle = ray.angle;
        if (strength > 0) {
          const dx = sX - centerX;
          const dy = sY - centerY;
          const angleToMouse = Math.atan2(dy, dx);

          let angleDiff = angleToMouse - ray.angle;
          while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
          while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

          // Smoothly interpolate bend
          targetAngle += angleDiff * (strength * 0.28);
        }

        const x2 = centerX + Math.cos(targetAngle) * currentLength;
        const y2 = centerY + Math.sin(targetAngle) * currentLength;

        ctx.beginPath();
        const gradient = ctx.createLinearGradient(centerX, centerY, x2, y2);
        const alpha = Math.min(currentOpacity, 0.85);

        // Premium Color Palette
        const baseColor = ray.colorType === 'white' ? '255, 255, 255' :
                         ray.colorType === 'violet' ? '108, 76, 255' : '45, 107, 255';

        gradient.addColorStop(0, `rgba(${baseColor}, 0)`);
        gradient.addColorStop(0.2, `rgba(${baseColor}, ${alpha * 0.4})`);
        gradient.addColorStop(0.6, `rgba(74, 92, 255, ${alpha * 0.15})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = ray.thickness * (1 + strength * 0.5);
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Atmospheric End Particles
        if (strength > 0.2) {
          const pSize = (ray.thickness * 0.6) + (strength * 0.8);
          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 255, 255, ${strength * 0.5 * alpha})`;
          ctx.arc(x2, y2, pSize, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [rays]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
    const maxDist = Math.max(rect.width, rect.height) / 1.5;
    const s = Math.pow(Math.max(0, 1 - dist / maxDist), 1.5);
    interactionStrength.set(s);
  };

  const handleMouseLeave = () => {
    interactionStrength.set(0);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      className={styles.rayFieldContainer}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <canvas ref={canvasRef} className={styles.rayCanvas} />

      <motion.div
        className={styles.logoVisual}
        style={{ scale: logoScale }}
      >
        <div className={styles.visualGlow} />
        <img src={SSELogo} alt="SSE Logo" className={styles.visualLogo} />
      </motion.div>
    </div>
  );
};
