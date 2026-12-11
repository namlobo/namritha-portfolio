"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const WHALE_FRAMES: string[][] = [
  [
    "                 .        :                ",
    "                '.'.    .'.'               ",
    "                  \\ \\  / /                 ",
    "       .--------.__`\\''/'__                ",
    "     .'  o         `------.'\\             ",
    "    /    _                 \\ \\            ",
    "   |    (_)   ____          | \\   |\\      ",
    "   |         /    \\         |  `--' \\     ",
    "    \\   `---'      '---'   /        /     ",
    "     `--.___          __.-'  .--.__/      ",
    "            `--------'      '             ",
  ],
  [
    "                 :        .                ",
    "               .'.'.    .'.'               ",
    "                  \\ \\  / /                 ",
    "       .--------.__`\\''/'__                ",
    "     .'  o         `------.'\\             ",
    "    /    _                 \\ \\      /|    ",
    "   |    (_)   ____          | \\    / |    ",
    "   |         /    \\         |  `--'  /    ",
    "    \\   `---'      '---'   /     ___/     ",
    "     `--.___          __.-'               ",
    "            `--------'                    ",
  ],
];

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  char: string;
  alpha: number;
  life: number;
}

export function AsciiWhale() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const flipProgressRef = useRef<number>(0);
  const isFlippingRef = useRef<boolean>(false);
  const extraBubblesRef = useRef<number>(0);

  useEffect(() => {
    const handleTrick = () => {
      isFlippingRef.current = true;
      flipProgressRef.current = 0;
      extraBubblesRef.current = 18;
    };

    window.addEventListener("nam:whale-trick", handleTrick);
    return () => window.removeEventListener("nam:whale-trick", handleTrick);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let drawStaticFrame: (() => void) | null = null;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(window.innerWidth, 1);
      height = Math.max(window.innerHeight, 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReducedMotion) drawStaticFrame?.();
    };

    resize();
    window.addEventListener("resize", resize);

    const bubbles: Bubble[] = [];
    let whaleX = width * 0.12;
    let tick = 0;
    let lastDraw = 0;
    const FRAME_INTERVAL = 1000 / 30; // Capped at 30fps
    const whaleWidth = 540;

    drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '18px "JetBrains Mono", monospace';
      ctx.fillStyle = "rgba(61, 224, 255, 0.12)";
      const lines = WHALE_FRAMES[0];
      const startX = Math.max(40, width * 0.52);
      const startY = Math.max(140, height * 0.38);
      lines.forEach((line, idx) => {
        ctx.fillText(line, startX, startY + idx * 22);
      });
      ctx.font = '14px "JetBrains Mono", monospace';
      ctx.fillStyle = "rgba(61, 224, 255, 0.1)";
      ctx.fillText("°", startX + 80, startY - 24);
      ctx.fillText("o", startX + 126, startY - 48);
      ctx.fillText("·", startX + 157, startY - 70);
    };

    const drawStaticOrFrame = (timestamp: number) => {
      animationId = 0;
      if (document.hidden) {
        return;
      }

      if (prefersReducedMotion) {
        drawStaticFrame?.();
        return;
      }

      if (timestamp - lastDraw < FRAME_INTERVAL) {
        animationId = requestAnimationFrame(drawStaticOrFrame);
        return;
      }
      lastDraw = timestamp;
      tick += 1;

      ctx.clearRect(0, 0, width, height);

      // Move whale slowly left-to-right then loop
      whaleX += 0.3;
      if (whaleX > width + 80) {
        whaleX = -whaleWidth - 40;
      }

      const baseY = height * 0.42 + Math.sin(tick * 0.008) * 7;
      const frameIndex = Math.floor(tick / 180) % WHALE_FRAMES.length;
      const lines = WHALE_FRAMES[frameIndex];

      // Handle flip command from CommandBar
      let rotation = 0;
      let yOffset = 0;
      if (isFlippingRef.current) {
        flipProgressRef.current += 0.055;
        const p = flipProgressRef.current;
        rotation = p * Math.PI * 2;
        yOffset = -Math.sin(p * Math.PI) * 55;
        if (p >= 1) {
          isFlippingRef.current = false;
          flipProgressRef.current = 0;
        }
      }

      // Spawn subtle trailing bubbles
      if (tick % 75 === 0 || extraBubblesRef.current > 0) {
        const count = extraBubblesRef.current > 0 ? 2 : 1;
        if (extraBubblesRef.current > 0) extraBubblesRef.current -= 1;
        const chars = ["o", "°", ".", "·"];
        for (let i = 0; i < count; i += 1) {
          bubbles.push({
            x: whaleX + 120 + (Math.random() - 0.5) * 40,
            y: baseY + yOffset + 25 + (Math.random() - 0.5) * 16,
            vx: -0.35 - Math.random() * 0.4,
            vy: -0.5 - Math.random() * 0.6,
            char: chars[Math.floor(Math.random() * chars.length)],
            alpha: 0.1,
            life: 1,
          });
        }
      }

      // Update & draw trailing bubbles
      ctx.font = '14px "JetBrains Mono", monospace';
      for (let i = bubbles.length - 1; i >= 0; i -= 1) {
        const b = bubbles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.life -= 0.015;
        if (b.life <= 0) {
          bubbles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(61, 224, 255, ${(b.alpha * b.life).toFixed(3)})`;
        ctx.fillText(b.char, b.x, b.y);
      }

      // Draw ultra-subtle background ASCII whale watermark
      ctx.save();
      const pivotX = whaleX + whaleWidth * 0.45;
      const pivotY = baseY + yOffset + 88;
      ctx.translate(pivotX, pivotY);
      ctx.rotate(rotation);
      ctx.translate(-pivotX, -pivotY);

      ctx.font = '18px "JetBrains Mono", monospace';
      lines.forEach((line, idx) => {
        ctx.fillStyle = "rgba(61, 224, 255, 0.12)";
        ctx.fillText(line, whaleX, baseY + yOffset + idx * 22);
      });
      ctx.restore();

      animationId = requestAnimationFrame(drawStaticOrFrame);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
        animationId = 0;
        return;
      }

      if (!document.hidden && !prefersReducedMotion) {
        lastDraw = performance.now();
        if (!animationId) {
          animationId = requestAnimationFrame(drawStaticOrFrame);
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    animationId = requestAnimationFrame(drawStaticOrFrame);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1]"
    />
  );
}
