import { useEffect, useRef } from "react";

const STAR_COUNT = 150;
const PALETTE = ["#ffffff", "#fdff00", "#a2a2a2"];

function resetStar(star, elapsed, initial = false) {
  const angle = Math.random() * Math.PI * 2;
  const radius = 0.18 + Math.random() * 0.82;
  star.x = Math.cos(angle) * radius;
  star.y = Math.sin(angle) * radius;
  star.z = initial ? 0.14 + Math.random() * 0.86 : 1;
  star.previousX = Number.NaN;
  star.previousY = Number.NaN;
  star.speed = 0.65 + Math.random() * 0.7;
  star.color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
  star.nextFlash = elapsed + 1 + Math.random() * 4;
  star.flashUntil = 0;
}

export default function SkillsBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const stars = Array.from({ length: STAR_COUNT }, () => ({}));
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let elapsed = 0;
    let lastFrameTime = 0;
    let animationFrame = 0;
    let isVisible = false;

    const draw = (deltaSeconds) => {
      if (!width || !height) return;
      const delta = Math.min(deltaSeconds, 0.08);
      elapsed += delta;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";

      const centerX = width / 2;
      const centerY = height / 2;
      const projectionScale = Math.min(width, height) * 0.84;

      for (const star of stars) {
        if (!reducedMotion) {
          star.z -= delta * 0.2 * star.speed;
          if (star.z <= 0.14) {
            resetStar(star, elapsed);
            continue;
          }
        }

        const perspective = 0.14 / Math.max(star.z, 0.001);
        const x = centerX + star.x * perspective * projectionScale;
        const y = centerY + star.y * perspective * projectionScale;
        if (x < -24 || x > width + 24 || y < -24 || y > height + 24) {
          resetStar(star, elapsed);
          continue;
        }

        if (elapsed >= star.nextFlash) {
          star.flashUntil = elapsed + 0.05 + Math.random() * 0.07;
          star.nextFlash = elapsed + 1 + Math.random() * 4;
        }
        const flashing = elapsed < star.flashUntil;
        const brightness = 0.18 + (1 - star.z) * 0.68;
        const radius = Math.min(2.2, 0.45 + (1 - star.z) * 1.5);

        if (
          !Number.isNaN(star.previousX) &&
          !Number.isNaN(star.previousY) &&
          !reducedMotion
        ) {
          context.globalAlpha = brightness * 0.42;
          context.strokeStyle = star.color;
          context.lineWidth = Math.max(0.45, radius * 0.35);
          context.beginPath();
          context.moveTo(star.previousX, star.previousY);
          context.lineTo(x, y);
          context.stroke();
        }

        context.globalAlpha = Math.min(1, brightness * (flashing ? 1.5 : 1));
        context.fillStyle = star.color;
        context.fillRect(
          x - radius,
          y - radius,
          radius * (flashing ? 2.6 : 2),
          radius * (flashing ? 2.6 : 2),
        );
        star.previousX = x;
        star.previousY = y;
      }

      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const nextWidth = Math.floor(bounds.width);
      const nextHeight = Math.floor(bounds.height);
      const nextPixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      if (
        width === nextWidth &&
        height === nextHeight &&
        pixelRatio === nextPixelRatio
      ) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      pixelRatio = nextPixelRatio;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      stars.forEach((star) => resetStar(star, elapsed, true));
      draw(0);
    };

    const animate = (time) => {
      const delta = lastFrameTime
        ? (time - lastFrameTime) / 1000
        : 1 / 60;
      lastFrameTime = time;
      draw(delta);
      if (isVisible && !document.hidden && !reducedMotion) {
        animationFrame = window.requestAnimationFrame(animate);
      } else {
        animationFrame = 0;
      }
    };

    const updateAnimation = () => {
      if (!isVisible || document.hidden || reducedMotion || animationFrame) return;
      lastFrameTime = 0;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let visibilityObserver;
    if (typeof IntersectionObserver !== "undefined") {
      visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) updateAnimation();
          else {
            window.cancelAnimationFrame(animationFrame);
            animationFrame = 0;
            lastFrameTime = 0;
          }
        },
        { rootMargin: "120px 0px" },
      );
      visibilityObserver.observe(canvas);
    } else {
      isVisible = true;
      updateAnimation();
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        lastFrameTime = 0;
      } else {
        updateAnimation();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="skills-background-canvas" aria-hidden="true" />;
}
