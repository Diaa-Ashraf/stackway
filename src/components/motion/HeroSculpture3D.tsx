'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type ModeKey = 'architecture' | 'systems' | 'cloud' | 'security';

interface ModePreset {
  key: ModeKey;
  labelEn: string;
  labelAr: string;
  chips: { label: string; position: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' }[];
  blocks: { pos: [number, number, number]; scale: [number, number, number]; rot: [number, number, number] }[];
  ringTilt: [number, number];
}

const MODE_PRESETS: ModePreset[] = [
  {
    key: 'architecture',
    labelEn: 'Architecture',
    labelAr: 'المعمارية',
    chips: [
      { label: '<stackway.core>', position: 'top-start' },
      { label: 'GET / 200 OK', position: 'top-end' },
      { label: 'FPS: 60 // WEBGL', position: 'bottom-start' },
      { label: 'UPTIME: 99.99%', position: 'bottom-end' },
    ],
    blocks: [
      { pos: [0, -0.82, 0], scale: [1.55, 0.34, 1.55], rot: [0, 0.25, 0] },
      { pos: [0, -0.34, 0], scale: [1.22, 0.32, 1.22], rot: [0, 0.55, 0] },
      { pos: [0, 0.14, 0], scale: [0.95, 0.32, 0.95], rot: [0, 0.85, 0] },
      { pos: [0, 0.64, 0], scale: [0.68, 0.34, 0.68], rot: [0, 1.15, 0] },
      { pos: [-1.1, 0.32, 0.45], scale: [0.24, 0.24, 0.24], rot: [0.4, 0.6, 0.2] },
      { pos: [1.15, -0.22, -0.35], scale: [0.28, 0.28, 0.28], rot: [0.2, 0.9, 0.4] },
    ],
    ringTilt: [1.05, 0.38],
  },
  {
    key: 'systems',
    labelEn: 'Systems',
    labelAr: 'الأنظمة',
    chips: [
      { label: 'erp.sync()', position: 'top-start' },
      { label: 'API // V2 ACTIVE', position: 'top-end' },
      { label: 'RBAC: ENFORCED', position: 'bottom-start' },
      { label: 'LATENCY: 14MS', position: 'bottom-end' },
    ],
    blocks: [
      { pos: [-0.72, 0.58, 0.25], scale: [0.76, 0.44, 0.76], rot: [0.15, 0.4, 0] },
      { pos: [0.72, 0.58, -0.25], scale: [0.76, 0.44, 0.76], rot: [-0.15, 0.8, 0] },
      { pos: [-0.72, -0.56, -0.25], scale: [0.76, 0.44, 0.76], rot: [0.1, 1.1, 0] },
      { pos: [0.72, -0.56, 0.25], scale: [0.76, 0.44, 0.76], rot: [-0.1, 0.2, 0] },
      { pos: [0, 0.02, 0], scale: [0.66, 0.66, 0.66], rot: [0.45, 0.78, 0.45] },
      { pos: [0, 1.18, 0], scale: [0.22, 0.22, 0.22], rot: [0.6, 0.6, 0] },
    ],
    ringTilt: [0.72, -0.52],
  },
  {
    key: 'cloud',
    labelEn: 'Cloud',
    labelAr: 'السحابة',
    chips: [
      { label: 'NVME.IO: 7.5GB/S', position: 'top-start' },
      { label: 'LITESPEED: ON', position: 'top-end' },
      { label: 'CAGEFS: ISOLATED', position: 'bottom-start' },
      { label: 'CLUSTER: READY', position: 'bottom-end' },
    ],
    blocks: [
      { pos: [-0.88, 0.0, 0], scale: [0.46, 1.55, 0.78], rot: [0, 0.22, 0] },
      { pos: [0, 0.08, 0.15], scale: [0.5, 1.72, 0.82], rot: [0, 0, 0] },
      { pos: [0.88, -0.02, 0], scale: [0.46, 1.55, 0.78], rot: [0, -0.22, 0] },
      { pos: [0, 1.18, 0], scale: [1.35, 0.12, 0.42], rot: [0, 0, 0] },
      { pos: [-0.88, -1.02, 0.3], scale: [0.26, 0.16, 0.26], rot: [0, 0.5, 0] },
      { pos: [0.88, -1.02, 0.3], scale: [0.26, 0.16, 0.26], rot: [0, 0.5, 0] },
    ],
    ringTilt: [1.32, 0.18],
  },
  {
    key: 'security',
    labelEn: 'Security',
    labelAr: 'الأمان',
    chips: [
      { label: 'WAF // SHIELD 100%', position: 'top-start' },
      { label: 'TLS 1.3 / AES-256', position: 'top-end' },
      { label: 'ZERO TRUST: ON', position: 'bottom-start' },
      { label: 'AUDIT: VERIFIED', position: 'bottom-end' },
    ],
    blocks: [
      { pos: [0, 0, 0], scale: [0.95, 0.95, 0.95], rot: [0.62, 0.78, 0.35] },
      { pos: [0, 0, 0], scale: [1.32, 0.22, 1.32], rot: [0.3, 0.4, 0.2] },
      { pos: [0, 0, 0], scale: [0.22, 1.32, 1.32], rot: [0.3, 0.4, 0.2] },
      { pos: [0, 0, 0], scale: [1.32, 1.32, 0.22], rot: [0.3, 0.4, 0.2] },
      { pos: [0, 1.15, 0], scale: [0.24, 0.24, 0.24], rot: [0.78, 0.78, 0] },
      { pos: [0, -1.15, 0], scale: [0.24, 0.24, 0.24], rot: [0.78, 0.78, 0] },
    ],
    ringTilt: [0.95, 0.78],
  },
];

interface HeroSculpture3DProps {
  lang?: 'en' | 'ar';
}

export function HeroSculpture3D({ lang = 'en' }: HeroSculpture3DProps) {
  const isAr = lang === 'ar';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [fallbackMode, setFallbackMode] = useState(false);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setFallbackMode(true);
      return;
    }

    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setClearColor(0x000000, 0);

    const width = mount.clientWidth || 440;
    const height = mount.clientHeight || 440;
    renderer.setSize(width, height);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    // Three-point luxury metallic studio lighting
    const ambient = new THREE.AmbientLight(0xf7f6f2, 0.55);
    scene.add(ambient);

    const goldKeyLight = new THREE.DirectionalLight(0xebd082, 2.8);
    goldKeyLight.position.set(4.5, 5.2, 4.5);
    scene.add(goldKeyLight);

    const platinumRimLight = new THREE.DirectionalLight(0xe4e4e7, 1.65);
    platinumRimLight.position.set(-4.5, -2.5, 3.2);
    scene.add(platinumRimLight);

    const goldCoreLight = new THREE.PointLight(0xd4af37, 2.6, 8);
    goldCoreLight.position.set(0, 0.2, 1.8);
    scene.add(goldCoreLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Materials
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x111114,
      metalness: 0.78,
      roughness: 0.24,
    });

    const brushedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.92,
      roughness: 0.2,
      emissive: 0x3b2b05,
      emissiveIntensity: 0.35,
    });

    const platinumMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.88,
      roughness: 0.24,
    });

    const goldEdgeMat = new THREE.LineBasicMaterial({
      color: 0xebd082,
      transparent: true,
      opacity: 0.65,
    });

    const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
    const unitEdgesGeo = new THREE.EdgesGeometry(unitBoxGeo);

    interface BlockNode {
      group: THREE.Group;
      mesh: THREE.Mesh;
      edges: THREE.LineSegments;
    }

    const blockNodes: BlockNode[] = [];
    const initialBlocks = MODE_PRESETS[0].blocks;

    for (let i = 0; i < initialBlocks.length; i++) {
      const bGroup = new THREE.Group();
      const mat = i % 3 === 1 ? brushedGoldMat : obsidianMat;
      const mesh = new THREE.Mesh(unitBoxGeo, mat);
      const edges = new THREE.LineSegments(unitEdgesGeo, goldEdgeMat);
      bGroup.add(mesh);
      bGroup.add(edges);

      const cfg = initialBlocks[i];
      bGroup.position.set(...cfg.pos);
      bGroup.scale.set(...cfg.scale);
      bGroup.rotation.set(...cfg.rot);

      rootGroup.add(bGroup);
      blockNodes.push({ group: bGroup, mesh, edges });
    }

    // Inner incandescent gold geometric core
    const coreGeo = new THREE.OctahedronGeometry(0.32, 0);
    const coreMesh = new THREE.Mesh(coreGeo, brushedGoldMat);
    rootGroup.add(coreMesh);

    // Counter-rotating metallic gyroscope rings
    const outerRingGeo = new THREE.TorusGeometry(1.92, 0.022, 16, 100);
    const outerRing = new THREE.Mesh(outerRingGeo, brushedGoldMat);
    outerRing.rotation.set(1.05, 0.38, 0);
    rootGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.52, 0.014, 14, 90);
    const innerRing = new THREE.Mesh(innerRingGeo, platinumMat);
    innerRing.rotation.set(-0.85, 0.65, 0);
    rootGroup.add(innerRing);

    // Orbiting micro-nodes
    const nodeGeo = new THREE.SphereGeometry(0.055, 14, 14);
    const orbitNodes: { mesh: THREE.Mesh; angle: number; radius: number; speed: number; yAmp: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const nMesh = new THREE.Mesh(nodeGeo, i % 2 === 0 ? brushedGoldMat : platinumMat);
      rootGroup.add(nMesh);
      orbitNodes.push({
        mesh: nMesh,
        angle: (i / 6) * Math.PI * 2,
        radius: i % 2 === 0 ? 1.92 : 1.52,
        speed: i % 2 === 0 ? 0.45 : -0.6,
        yAmp: 0.32,
      });
    }

    // Mouse parallax tracking
    let targetRotX = 0.14;
    let targetRotY = -0.25;
    const handlePointerMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
      targetRotY = nx * 0.48;
      targetRotX = -ny * 0.32 + 0.12;
    };
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    // Visibility & Resize guards (declared before interval/observers)
    let isVisible = true;
    let isTabActive = true;
    let animId = 0;

    // Mode auto-cycle every 5.5s
    const cycleTimer = setInterval(() => {
      if (!isVisible || !isTabActive) return;
      setActiveIdx((prev) => (prev + 1) % MODE_PRESETS.length);
    }, 5500);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
      setFallbackMode(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 440;
      const h = mount.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (containerRef.current) resizeObserver.observe(containerRef.current);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isTabActive && !animId) {
          animId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) intersectionObserver.observe(containerRef.current);

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive && isVisible && !animId) {
        animId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible || !isTabActive) {
        animId = 0;
        return;
      }

      const elapsed = clock.getElapsedTime();
      const preset = MODE_PRESETS[activeIdxRef.current] || MODE_PRESETS[0];

      // Smoothly morph blocks toward active preset
      for (let i = 0; i < blockNodes.length; i++) {
        const node = blockNodes[i];
        const target = preset.blocks[i];
        if (!target) continue;

        const floatY = Math.sin(elapsed * 1.4 + i * 0.9) * 0.04;
        node.group.position.x += (target.pos[0] - node.group.position.x) * 0.065;
        node.group.position.y += (target.pos[1] + floatY - node.group.position.y) * 0.065;
        node.group.position.z += (target.pos[2] - node.group.position.z) * 0.065;

        node.group.scale.x += (target.scale[0] - node.group.scale.x) * 0.065;
        node.group.scale.y += (target.scale[1] - node.group.scale.y) * 0.065;
        node.group.scale.z += (target.scale[2] - node.group.scale.z) * 0.065;

        node.group.rotation.x += (target.rot[0] - node.group.rotation.x) * 0.055;
        node.group.rotation.y += (target.rot[1] + elapsed * 0.14 - node.group.rotation.y) * 0.04;
        node.group.rotation.z += (target.rot[2] - node.group.rotation.z) * 0.055;
      }

      coreMesh.rotation.y = elapsed * 0.9;
      coreMesh.rotation.x = Math.sin(elapsed * 0.7) * 0.35;

      outerRing.rotation.x += (preset.ringTilt[0] - outerRing.rotation.x) * 0.04;
      outerRing.rotation.y += (preset.ringTilt[1] - outerRing.rotation.y) * 0.04;
      outerRing.rotation.z = elapsed * 0.22;

      innerRing.rotation.z = -elapsed * 0.3;
      innerRing.rotation.x = -0.85 + Math.sin(elapsed * 0.4) * 0.12;

      for (let i = 0; i < orbitNodes.length; i++) {
        const o = orbitNodes[i];
        const a = o.angle + elapsed * o.speed;
        o.mesh.position.set(
          Math.cos(a) * o.radius,
          Math.sin(a * 1.5) * o.yAmp,
          Math.sin(a) * o.radius * 0.65
        );
      }

      rootGroup.rotation.x += (targetRotX + Math.sin(elapsed * 0.5) * 0.04 - rootGroup.rotation.x) * 0.055;
      rootGroup.rotation.y += (targetRotY + elapsed * 0.16 - rootGroup.rotation.y) * 0.04;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      clearInterval(cycleTimer);
      if (animId) cancelAnimationFrame(animId);

      scene.clear();
      unitBoxGeo.dispose();
      unitEdgesGeo.dispose();
      coreGeo.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      nodeGeo.dispose();
      obsidianMat.dispose();
      brushedGoldMat.dispose();
      platinumMat.dispose();
      goldEdgeMat.dispose();
      renderer.dispose();
      mount.replaceChildren();
    };
  }, []);

  const currentPreset = MODE_PRESETS[activeIdx] || MODE_PRESETS[0];

  const posClasses: Record<string, string> = {
    'top-start': 'top-[6%] start-[2%]',
    'top-end': 'top-[14%] end-[2%]',
    'bottom-start': 'bottom-[14%] start-[4%]',
    'bottom-end': 'bottom-[6%] end-[4%]',
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[34rem] flex flex-col items-center justify-center select-none"
    >
      {/* 3D WebGL Stage */}
      <div className="relative aspect-square w-full flex items-center justify-center">
        {/* Ambient Volumetric Gold Halo behind 3D Monolith */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14%] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.22),rgba(212,212,216,0.06)_48%,transparent_72%)] blur-2xl"
        />

        {fallbackMode ? (
          <svg viewBox="0 0 360 360" className="w-4/5 h-4/5" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="gold-monolith" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EBD082" />
                <stop offset="55%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#9B7822" />
              </linearGradient>
            </defs>
            <ellipse cx="180" cy="180" rx="145" ry="72" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1.2" transform="rotate(-18 180 180)" />
            <ellipse cx="180" cy="180" rx="115" ry="56" stroke="#D4D4D8" strokeOpacity="0.3" strokeWidth="1" transform="rotate(24 180 180)" />
            <polygon points="180,82 252,122 180,162 108,122" fill="#18181C" stroke="url(#gold-monolith)" strokeWidth="1.5" />
            <polygon points="108,122 180,162 180,238 108,198" fill="#0E0E10" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1.2" />
            <polygon points="252,122 180,162 180,238 252,198" fill="url(#gold-monolith)" fillOpacity="0.88" stroke="#EBD082" strokeWidth="1.2" />
          </svg>
        ) : (
          <div ref={mountRef} className="h-full w-full cursor-default" />
        )}

        {/* Floating Metallic Telemetry Chips */}
        <div className="pointer-events-none absolute inset-0 z-10">
          {currentPreset.chips.map((chip) => (
            <div
              key={chip.position}
              className={`absolute ${posClasses[chip.position]} transition-all duration-500`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line-strong)] bg-[#0E0E10]/90 px-2.5 sm:px-3 py-1 font-mono text-[10px] sm:text-xs text-[var(--gold-bright)] backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.75)] tabular-nums">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                <span>{chip.label}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 3D Formation Switcher */}
      <div
        role="tablist"
        aria-label={isAr ? 'أوضاع التشكيل ثلاثي الأبعاد' : '3D architecture modes'}
        className="mt-2 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[#0E0E10]/90 p-1.5 backdrop-blur-md shadow-lg"
      >
        {MODE_PRESETS.map((preset, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={preset.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-1 rounded-full font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#EBD082] to-[#D4AF37] text-[#070708] shadow-[0_2px_12px_rgba(212,175,55,0.4)]'
                  : 'text-[var(--muted)] hover:text-[#F7F6F2]'
              }`}
            >
              {isAr ? preset.labelAr : preset.labelEn}
            </button>
          );
        })}
      </div>
    </div>
  );
}
