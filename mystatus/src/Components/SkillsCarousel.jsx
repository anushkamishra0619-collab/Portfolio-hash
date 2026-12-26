import { useEffect, useRef, useState } from "react";

const DEAL_STAGGER_MS = 45;
const DEAL_DURATION_MS = 650;
const AUTO_SCROLL_SPEED = 48;

function wrapCentered(value, span) {
  const wrapped = (value + span / 2) % span;
  return (wrapped < 0 ? wrapped + span : wrapped) - span / 2;
}

function positionCards(scene, cards, travel) {
  if (!scene.step || !scene.period) return;

  const origin = (scene.period - scene.step) / 2;
  cards.forEach((card, index) => {
    if (!card) return;
    const position = scene.dealt
      ? wrapCentered(index * scene.step - origin - travel, scene.period)
      : 0;
    scene.slots[index] = position;
    card.style.setProperty("--x", `${position}px`);
  });
}

export default function SkillsCarousel({ skills }) {
  const carouselRef = useRef(null);
  const cardsRef = useRef([]);
  const sceneRef = useRef({
    dealt: false,
    ready: false,
    reducedMotion: false,
    step: 0,
    lap: 0,
    period: 0,
    total: skills.length * 3,
    current: 0,
    target: 0,
    slots: [],
    advance: null,
  });
  const [copies, setCopies] = useState(3);
  const [dealt, setDealt] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;

    const measure = () => {
      const card = cardsRef.current[0]?.querySelector(".skills-carousel-card");
      if (!card) return;

      const width = card.getBoundingClientRect().width;
      const gap = Number.parseFloat(
        window.getComputedStyle(carousel).getPropertyValue("--skills-gap"),
      );
      const step = width + (Number.isFinite(gap) ? gap : 16);
      const lap = step * skills.length;
      const nextCopies = Math.max(
        3,
        Math.ceil((carousel.clientWidth + width) / lap) + 1,
      );
      const scene = sceneRef.current;

      scene.step = step;
      scene.lap = lap;
      scene.total = skills.length * nextCopies;
      scene.period = scene.total * step;
      setCopies((current) => current === nextCopies ? current : nextCopies);
      positionCards(scene, cardsRef.current, scene.current);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(carousel);
    return () => observer.disconnect();
  }, [skills.length]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;

    const startDealing = () => {
      if (sceneRef.current.dealt) return;
      sceneRef.current.dealt = true;
      sceneRef.current.reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      setDealt(true);
    };

    if (typeof IntersectionObserver === "undefined") {
      startDealing();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        startDealing();
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!dealt) return undefined;
    const frame = window.requestAnimationFrame(() => {
      positionCards(sceneRef.current, cardsRef.current, sceneRef.current.current);
    });

    if (sceneRef.current.reducedMotion) {
      return () => window.cancelAnimationFrame(frame);
    }

    const totalCards = sceneRef.current.total;
    const delay = (totalCards - 1) * DEAL_STAGGER_MS + DEAL_DURATION_MS;
    const timer = window.setTimeout(() => {
      sceneRef.current.ready = true;
      setReady(true);
      sceneRef.current.advance?.(0);
    }, delay);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [copies, dealt]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return undefined;
    const scene = sceneRef.current;

    let frame = 0;
    let lastTime = 0;

    const paint = (time) => {
      const deltaTime = lastTime
        ? Math.min(0.064, (time - lastTime) / 1000)
        : 1 / 60;
      lastTime = time;
      if (scene.ready && !scene.reducedMotion) {
        scene.target += AUTO_SCROLL_SPEED * deltaTime;
      }

      const blend = 1 - Math.pow(0.84, deltaTime * 60);
      scene.current += (scene.target - scene.current) * blend;
      if (scene.lap > 0) {
        while (scene.current >= scene.lap) {
          scene.current -= scene.lap;
          scene.target -= scene.lap;
        }
        while (scene.current < 0) {
          scene.current += scene.lap;
          scene.target += scene.lap;
        }
      }

      if (Math.abs(scene.target - scene.current) < 0.05) {
        scene.current = scene.target;
      }
      positionCards(scene, cardsRef.current, scene.current);

      if (
        (scene.ready && !scene.reducedMotion) ||
        Math.abs(scene.target - scene.current) >= 0.05
      ) {
        frame = window.requestAnimationFrame(paint);
      } else {
        frame = 0;
        lastTime = 0;
      }
    };

    const advance = (distance) => {
      if (!scene.ready || !scene.lap) return;
      scene.target += distance;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    scene.advance = advance;

    const handleWheel = (event) => {
      if (!scene.ready || event.ctrlKey) return;
      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      else if (event.deltaMode === 2) delta *= carousel.clientHeight || 800;
      delta = Math.max(-180, Math.min(180, delta));
      if (!delta) return;
      event.preventDefault();
      advance(delta * 0.75);
    };

    let touchY = null;
    const handleTouchStart = (event) => {
      touchY = scene.ready
        ? event.touches[0]?.clientY ?? null
        : null;
    };
    const handleTouchMove = (event) => {
      const y = event.touches[0]?.clientY;
      if (y == null || touchY == null) return;
      event.preventDefault();
      advance((touchY - y) * 0.75);
      touchY = y;
    };
    const clearTouch = () => {
      touchY = null;
    };

    carousel.addEventListener("wheel", handleWheel, { passive: false });
    carousel.addEventListener("touchstart", handleTouchStart, { passive: true });
    carousel.addEventListener("touchmove", handleTouchMove, { passive: false });
    carousel.addEventListener("touchend", clearTouch, { passive: true });
    carousel.addEventListener("touchcancel", clearTouch, { passive: true });

    return () => {
      carousel.removeEventListener("wheel", handleWheel);
      carousel.removeEventListener("touchstart", handleTouchStart);
      carousel.removeEventListener("touchmove", handleTouchMove);
      carousel.removeEventListener("touchend", clearTouch);
      carousel.removeEventListener("touchcancel", clearTouch);
      scene.advance = null;
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handlePointerMove = (event) => {
    const scene = sceneRef.current;
    if (!scene.ready || event.pointerType !== "mouse") return;
    const bounds = carouselRef.current.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    const radius = 360;

    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const distance = Math.hypot(x - (scene.slots[index] ?? 0), y);
      const flip = distance < radius
        ? 180 * Math.max(0, 1 - distance / radius)
        : 0;
      card.style.setProperty("--flip", `${flip}deg`);
    });
  };

  const handlePointerLeave = () => {
    cardsRef.current.forEach((card) => card?.style.setProperty("--flip", "0deg"));
  };

  const handleKeyDown = (event) => {
    if (!sceneRef.current.ready) return;
    const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    sceneRef.current.advance?.(direction * sceneRef.current.step);
  };

  const totalCards = copies * skills.length;

  return (
    <div
      ref={carouselRef}
      className={`skills-carousel${dealt ? " is-dealt" : ""}${ready ? " is-ready" : ""}`}
      role="region"
      aria-label="Skills carousel. Scroll or use the arrow keys to browse."
      tabIndex={0}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <ul className="skills-carousel-list" role="list">
        {Array.from({ length: totalCards }, (_, index) => (
          <li
            className="skills-carousel-item"
            key={`${skills[index % skills.length]}-${index}`}
            ref={(element) => {
              cardsRef.current[index] = element;
            }}
            aria-hidden={index >= skills.length}
            style={{
              "--deal-delay": `${index * DEAL_STAGGER_MS}ms`,
              "--stack-x": `${((index % 5) - 2) * 5}px`,
              "--stack-y": `${((index % 4) - 1.5) * 5}px`,
              "--stack-rotation": `${((index % 7) - 3) * 2}deg`,
              zIndex: totalCards - index,
            }}
          >
            <div className="skills-carousel-card">
              <span>{skills[index % skills.length]}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
