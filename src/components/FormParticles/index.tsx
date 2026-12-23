import { useColorMode } from "@docusaurus/theme-common";
import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

type Kind = "dot" | "input" | "checkbox" | "radio" | "braces";
interface Particle {
  kind: Kind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: number;
}

const LINK_DISTANCE = 140;
const POINTER_DISTANCE = 190;
const KINDS: Kind[] = [
  "dot", "dot", "dot", "dot", "dot",
  "input", "checkbox", "radio", "braces",
];
// Lime and cyan of the logo, as "r, g, b".
const COLORS = {
  dark: ["133, 232, 28", "34, 211, 238"],
  light: ["61, 122, 0", "8, 125, 150"],
};

const drawParticle = (ctx: CanvasRenderingContext2D, p: Particle, rgb: string) => {
  ctx.strokeStyle = `rgba(${rgb}, 0.55)`;
  ctx.fillStyle = `rgba(${rgb}, 0.75)`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  switch (p.kind) {
    case "input":
      ctx.roundRect(p.x - 21, p.y - 7, 42, 14, 4);
      ctx.moveTo(p.x - 15, p.y - 3);
      ctx.lineTo(p.x - 15, p.y + 3);
      ctx.stroke();
      break;
    case "checkbox":
      ctx.roundRect(p.x - 7, p.y - 7, 14, 14, 3);
      ctx.moveTo(p.x - 3.5, p.y);
      ctx.lineTo(p.x - 1, p.y + 3);
      ctx.lineTo(p.x + 4, p.y - 3);
      ctx.stroke();
      break;
    case "radio":
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "braces":
      ctx.font = "600 17px ui-monospace, Menlo, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("{ }", p.x, p.y);
      break;
    default:
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
  }
};

/** Decorative: the parts of a form drift by and link up with their neighbours. */
export default function FormParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { colorMode } = useColorMode();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = COLORS[colorMode === "light" ? "light" : "dark"];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -9999, y: -9999 };
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let onScreen = true;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = box.width * ratio;
      canvas.height = box.height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Keep the ones there are, so that a resize doesn't restart the picture.
      particles.forEach((p) => {
        p.x *= box.width / width;
        p.y *= box.height / height;
      });
      width = box.width;
      height = box.height;
      const count = Math.round(
        Math.min(95, Math.max(22, (width * height) / 19000))
      );
      particles.length = Math.min(particles.length, count);
      while (particles.length < count)
        particles.push({
          kind: KINDS[particles.length % KINDS.length],
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          size: 1.4 + Math.random() * 1.4,
          color: Math.random() < 0.6 ? 0 : 1,
        });
      draw();
    };

    const link = (
      a: Particle,
      x: number,
      y: number,
      reach: number,
      strength: number
    ) => {
      const distance = Math.hypot(a.x - x, a.y - y);
      if (distance > reach) return;
      ctx.strokeStyle = `rgba(${colors[a.color]}, ${(1 - distance / reach) * strength})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, i) => {
        for (let j = i + 1; j < particles.length; j++)
          link(p, particles[j].x, particles[j].y, LINK_DISTANCE, 0.28);
        link(p, pointer.x, pointer.y, POINTER_DISTANCE, 0.6);
      });
      particles.forEach((p) => drawParticle(ctx, p, colors[p.color]));
    };

    const step = () => {
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -30) p.x = width + 30;
        else if (p.x > width + 30) p.x = -30;
        if (p.y < -30) p.y = height + 30;
        else if (p.y > height + 30) p.y = -30;
      });
      draw();
      frame = requestAnimationFrame(step);
    };

    const updateRunning = () => {
      cancelAnimationFrame(frame);
      if (onScreen && !document.hidden && !reducedMotion.matches)
        frame = requestAnimationFrame(step);
    };
    const onPointerMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      updateRunning();
    });
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", updateRunning);
    reducedMotion.addEventListener("change", updateRunning);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", updateRunning);
      reducedMotion.removeEventListener("change", updateRunning);
    };
  }, [colorMode]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
