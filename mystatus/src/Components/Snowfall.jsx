import { useEffect, useRef } from "react";

const FLAKE_COUNT = 160;

export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let lastFrameTime = 0;
    const flakes = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#fff";
      for (const flake of flakes) {
        context.globalAlpha = flake.opacity;
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      flakes.length = 0;
      for (let index = 0; index < FLAKE_COUNT; index += 1) {
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 1.4 + Math.random() * 1.8,
          speed: 0.6 + Math.random() * 1.8,
          sway: 0.3 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.45 + Math.random() * 0.5,
        });
      }
      draw();
    };

    const animate = (time) => {
      const frameScale = lastFrameTime ? Math.min((time - lastFrameTime) / 16.67, 2) : 1;
      lastFrameTime = time;

      for (const flake of flakes) {
        flake.y += flake.speed * frameScale;
        flake.x += Math.sin(time * 0.001 + flake.phase) * flake.sway;
        if (flake.y > height + flake.radius) {
          flake.y = -flake.radius;
          flake.x = Math.random() * width;
        }
        if (flake.x < -flake.radius) flake.x = width + flake.radius;
        if (flake.x > width + flake.radius) flake.x = -flake.radius;
      }

      draw();
      animationFrame = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reducedMotion) animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}
