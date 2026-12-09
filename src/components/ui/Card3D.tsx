'use client';

import React, { useRef, useState, useEffect } from 'react';

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glowColor?: string;
  borderGlow?: boolean;
  as?: 'div' | 'article' | 'li';
}

export function Card3D({
  children,
  className = '',
  intensity = 7,
  glowColor = 'rgba(212, 175, 55, 0.16)',
  borderGlow = true,
  as = 'div',
}: Card3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, x: 50, y: 50, active: false });
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setCanHoverTilt(!reduced && finePointer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canHoverTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((py - 50) / 50) * -intensity;
    const ry = ((px - 50) / 50) * intensity;
    setTilt({ rx, ry, x: px, y: py, active: true });
  };

  const handleMouseLeave = () => {
    if (!canHoverTilt) return;
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const Component = as as React.ElementType;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: canHoverTilt
          ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.active ? '6px' : '0px'})`
          : undefined,
        transition: tilt.active
          ? 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative obsidian-surface ${borderGlow ? 'gold-sheen-border' : ''} ${className}`}
    >
      {/* Dynamic specular champagne-gold sheen following pointer */}
      {canHoverTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(460px circle at ${tilt.x}% ${tilt.y}%, ${glowColor}, transparent 68%)`,
          }}
        />
      )}
      {children}
    </Component>
  );
}
