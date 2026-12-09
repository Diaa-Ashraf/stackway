'use client';

import React, { useEffect, useRef } from 'react';

interface DepthNode {
  x: number;
  y: number;
  z: number;
  vz: number;
  size: number;
  isGold: boolean;
  pulseOffset: number;
}

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let gridCanvas: HTMLCanvasElement | null = null;
    let goldStamp: HTMLCanvasElement | null = null;
    let platinumStamp: HTMLCanvasElement | null = null;
    let nodes: DepthNode[] = [];

    const createStamp = (outerColor: string, innerColor: string): HTMLCanvasElement => {
      const stamp = document.createElement('canvas');
      const size = 44;
      stamp.width = size;
      stamp.height = size;
      const sCtx = stamp.getContext('2d');
      if (sCtx) {
        const half = size / 2;
        const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, innerColor);
        grad.addColorStop(0.35, outerColor);
        grad.addColorStop(1, 'rgba(7, 7, 8, 0)');
        sCtx.fillStyle = grad;
        sCtx.beginPath();
        sCtx.arc(half, half, half, 0, Math.PI * 2);
        sCtx.fill();
      }
      return stamp;
    };

    const initScene = () => {
      const isMobile = width < 768;

      gridCanvas = document.createElement('canvas');
      gridCanvas.width = width + 40;
      gridCanvas.height = height + 40;
      const gCtx = gridCanvas.getContext('2d');
      if (gCtx) {
        gCtx.fillStyle = 'rgba(212, 175, 55, 0.06)';
        const step = isMobile ? 64 : 52;
        for (let x = step / 2; x < gridCanvas.width; x += step) {
          for (let y = step / 2; y < gridCanvas.height; y += step) {
            gCtx.fillRect(x, y, 1, 1);
          }
        }
      }

      goldStamp = createStamp('rgba(212, 175, 55, 0.34)', 'rgba(235, 208, 130, 0.95)');
      platinumStamp = createStamp('rgba(212, 212, 216, 0.25)', 'rgba(247, 246, 242, 0.9)');

      const count = isMobile ? 16 : 36;
      nodes = [];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: (Math.random() - 0.5) * width * 1.4,
          y: (Math.random() - 0.5) * height * 1.4,
          z: Math.random() * 900 + 100,
          vz: Math.random() * 0.45 + 0.22,
          size: Math.random() * 1.4 + 1.1,
          isGold: i % 3 !== 0,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    initScene();

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!canvas) return;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initScene();
      }, 150);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let isVisibleOnScreen = true;
    const handleScroll = () => {
      const scrolledPast = window.scrollY > Math.min(window.innerHeight * 1.15, 900);
      if (scrolledPast && isVisibleOnScreen) {
        isVisibleOnScreen = false;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      } else if (!scrolledPast && !isVisibleOnScreen) {
        isVisibleOnScreen = true;
        if (!animationFrameId && !document.hidden) {
          animationFrameId = requestAnimationFrame(render);
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    let time = 0;
    const fov = 420;

    const render = () => {
      if (!isVisibleOnScreen || document.hidden) {
        animationFrameId = 0;
        return;
      }

      time += 0.014;
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      const parallaxX = (mouseX / width - 0.5) * 32;
      const parallaxY = (mouseY / height - 0.5) * 32;

      ctx.clearRect(0, 0, width, height);

      if (gridCanvas) {
        ctx.drawImage(gridCanvas, parallaxX * 0.15 - 20, parallaxY * 0.15 - 20);
      }

      const cx = width / 2 + parallaxX * 0.55;
      const cy = height / 2 + parallaxY * 0.55;
      const isMobile = width < 768;

      const projected: { x: number; y: number; scale: number; isGold: boolean; size: number }[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.z -= n.vz;
        if (n.z <= 40) {
          n.z = 1000;
          n.x = (Math.random() - 0.5) * width * 1.4;
          n.y = (Math.random() - 0.5) * height * 1.4;
        }

        const scale = fov / (fov + n.z);
        const px = cx + n.x * scale;
        const py = cy + n.y * scale;
        const pulse = 0.85 + Math.sin(time * 1.6 + n.pulseOffset) * 0.2;

        if (px >= -40 && px <= width + 40 && py >= -40 && py <= height + 40) {
          projected.push({
            x: px,
            y: py,
            scale,
            isGold: n.isGold,
            size: n.size * scale * 2.1 * pulse,
          });
        }
      }

      // Subtle 3D constellation mesh lines on desktop
      if (!isMobile && projected.length > 1) {
        ctx.lineWidth = 0.7;
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.09)';
        ctx.beginPath();
        const maxDistSq = 145 * 145;
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          for (let j = i + 1; j < projected.length; j++) {
            const b = projected[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            if (dx * dx + dy * dy < maxDistSq) {
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
            }
          }
        }
        ctx.stroke();
      }

      // Render 3D depth nodes with cached metallic glow stamps
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const stamp = pt.isGold ? goldStamp : platinumStamp;
        if (stamp) {
          const glowSize = Math.max(8, pt.size * 5.2);
          ctx.globalAlpha = Math.min(0.9, pt.scale * 1.15);
          ctx.drawImage(stamp, pt.x - glowSize / 2, pt.y - glowSize / 2, glowSize, glowSize);
        }
      }
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && isVisibleOnScreen) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(render);
      } else {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (resizeTimer) clearTimeout(resizeTimer);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Warm metallic gold & platinum ambient glows on Obsidian Carbon */}
      <div className="absolute -top-[14vh] -start-[12vw] h-[58vh] w-[52vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.11),transparent_70%)]" />
      <div className="absolute -end-[10vw] -bottom-[15vh] h-[60vh] w-[54vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,212,216,0.06),transparent_70%)]" />

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
