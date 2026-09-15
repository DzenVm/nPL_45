"use client";

import { useEffect, useRef } from "react";
import styles from "./strategy-canvas.module.css";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  settlement: boolean;
};

/**
 * Ręcznie napisana animacja tła — bez biblioteki animacyjnej. Węzły
 * poruszają się bardzo wolno, a linie rysowane są tylko między najbliższymi
 * sąsiadami, więc efekt przypomina żywą, ale spokojną mapę szlaków.
 */
export function StrategyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    let frame = 0;
    let rafId = 0;

    function seedNodes() {
      const count = Math.max(10, Math.round((width * height) / 26000));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        settlement: i % 5 === 0,
      }));
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    }

    function step() {
      ctx!.clearRect(0, 0, width, height);
      frame += 1;

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i]!;
          const b = nodes[j]!;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          const maxDist = 130;
          if (dist < maxDist) {
            ctx!.strokeStyle = `rgba(201, 122, 61, ${0.16 * (1 - dist / maxDist)})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      for (const node of nodes) {
        const pulse = node.settlement
          ? 2.2 + Math.sin(frame / 40 + node.x) * 0.8
          : 1.4;
        ctx!.fillStyle = node.settlement
          ? "rgba(47, 93, 80, 0.55)"
          : "rgba(47, 93, 80, 0.28)";
        ctx!.beginPath();
        ctx!.arc(node.x, node.y, pulse, 0, Math.PI * 2);
        ctx!.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(step);
      }
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    step();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
