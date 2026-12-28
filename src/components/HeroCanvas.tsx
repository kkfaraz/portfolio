"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  tone: number;
}

interface HeroCanvasProps {
  className?: string;
}

/**
 * Restrained neural-network field rendered behind the hero.
 * - DPR-capped, pauses when off-screen or when the tab is hidden.
 * - Renders one static frame for users who prefer reduced motion.
 * - Pointer influence is gentle (no repelling explosions).
 */
export function HeroCanvas({ className }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const hostEl = host;
    const c = ctx;
    const cv = canvas;

    let width = 0;
    let height = 0;
    let nodes: ParticleNode[] = [];
    let raf = 0;
    let visible = true;
    let tabVisible = !document.hidden;
    const pointer = { x: -9999, y: -9999, active: false };

    function createNode(): ParticleNode {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: 0.6 + Math.random() * 1.5,
        tone: Math.random(),
      };
    }

    function resize() {
      const rect = hostEl.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(width * dpr);
      cv.height = Math.round(height * dpr);
      cv.style.width = `${width}px`;
      cv.style.height = `${height}px`;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round((width * height) / 24000);
      const count = Math.max(18, Math.min(width < 640 ? 26 : 66, target));
      nodes = Array.from({ length: count }, createNode);
      draw();
    }

    function draw() {
      c.clearRect(0, 0, width, height);
      const linkDistance = width < 640 ? 110 : 160;

      // Connections
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const strength = 1 - dist / linkDistance;
            c.strokeStyle =
              a.tone > 0.8 || b.tone > 0.8
                ? `rgba(140, 160, 255, ${(strength * 0.3).toFixed(3)})`
                : `rgba(200, 208, 235, ${(strength * 0.15).toFixed(3)})`;
            c.lineWidth = 0.6;
            c.beginPath();
            c.moveTo(a.x, a.y);
            c.lineTo(b.x, b.y);
            c.stroke();
          }
        }

        // Pointer connections
        if (pointer.active) {
          const dxp = a.x - pointer.x;
          const dyp = a.y - pointer.y;
          const distP = Math.hypot(dxp, dyp);
          if (distP < 230) {
            const strength = 1 - distP / 230;
            c.strokeStyle = `rgba(109, 139, 255, ${(strength * 0.42).toFixed(3)})`;
            c.lineWidth = 0.7;
            c.beginPath();
            c.moveTo(a.x, a.y);
            c.lineTo(pointer.x, pointer.y);
            c.stroke();
          }
        }
      }

      // Nodes
      for (const node of nodes) {
        const nearPointer = pointer.active
          ? Math.max(
              0,
              1 - Math.hypot(node.x - pointer.x, node.y - pointer.y) / 170
            )
          : 0;
        const radius = node.r + nearPointer * 1.1;
        c.beginPath();
        c.arc(node.x, node.y, radius, 0, Math.PI * 2);
        c.fillStyle =
          node.tone > 0.82
            ? `rgba(150, 168, 255, ${0.55 + nearPointer * 0.4})`
            : `rgba(214, 219, 240, ${0.28 + nearPointer * 0.5})`;
        c.fill();
      }
    }

    function step() {
      if (!visible || !tabVisible) {
        raf = 0;
        return;
      }
      for (const node of nodes) {
        if (pointer.active) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 230) {
            const force = (1 - dist / 230) * 0.012;
            node.vx += (dx / dist) * force;
            node.vy += (dy / dist) * force;
          }
        }
        node.vx *= 0.995;
        node.vy *= 0.995;
        node.x += node.vx;
        node.y += node.vy;

        // Soft wrap-around keeps density stable.
        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;
      }
      draw();
      raf = window.requestAnimationFrame(step);
    }

    function start() {
      if (reduced || raf) return;
      raf = window.requestAnimationFrame(step);
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const rect = hostEl.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.y >= 0 &&
        pointer.x <= rect.width &&
        pointer.y <= rect.height;
      if (reduced) draw();
    }

    function handlePointerLeave() {
      pointer.active = false;
      if (reduced) draw();
    }

    function handleVisibility() {
      tabVisible = !document.hidden;
      if (tabVisible) start();
    }

    resize();
    if (reduced) {
      draw();
    } else {
      start();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(host);

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}
