"use client";

import { useEffect, useRef } from "react";

export function StoryEyes() {
  const eyes = useRef<SVGSVGElement>(null);
  const pupils = useRef<SVGGElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let blinkTimer: ReturnType<typeof setTimeout>;
    let blinkEnd: ReturnType<typeof setTimeout>;
    let idleTimer: ReturnType<typeof setTimeout>;
    let frame = 0;
    let lastMove = 0;
    let x = 0;
    let y = 0;

    const look = () => {
      frame = 0;
      if (motion.matches || !eyes.current || !pupils.current) return;
      const rect = eyes.current.getBoundingClientRect();
      const dx = x - rect.left - rect.width / 2;
      const dy = y - rect.top - rect.height * 0.6;
      const length = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, length / 240);
      pupils.current.style.transform = `translate(${(dx / length) * 10 * reach}px, ${(dy / length) * 13 * reach + 2}px)`;
    };
    const onPointer = (event: PointerEvent) => {
      lastMove = performance.now();
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(look);
    };
    const blink = () => {
      blinkTimer = setTimeout(blink, 3500 + Math.random() * 3500);
      if (motion.matches || document.hidden) return;
      eyes.current?.classList.add("blink");
      blinkEnd = setTimeout(() => eyes.current?.classList.remove("blink"), 120);
    };
    const idle = () => {
      idleTimer = setTimeout(idle, 3000 + Math.random() * 2200);
      if (
        motion.matches ||
        document.hidden ||
        performance.now() - lastMove < 3500 ||
        !pupils.current
      )
        return;
      pupils.current.style.transform = `translate(${(Math.random() - 0.5) * 15}px, ${(Math.random() - 0.5) * 12}px)`;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    blinkTimer = setTimeout(blink, 2500);
    idleTimer = setTimeout(idle, 5000);
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      clearTimeout(blinkTimer);
      clearTimeout(blinkEnd);
      clearTimeout(idleTimer);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={eyes}
      className="eyes"
      viewBox="0 0 210 130"
      aria-hidden="true"
      focusable="false"
      onPointerEnter={() => eyes.current?.classList.add("surprised")}
      onPointerLeave={() => eyes.current?.classList.remove("surprised")}
    >
      <path className="brow" d="M21 17C24 17 27 15 30 14C35 11 40 8 45 4" />
      <path
        className="brow"
        d="M163 4C167 8 170 11 176 14C181 16 185 17 190 17"
      />
      <g className="lid">
        <ellipse cx="62" cy="92" rx="39" ry="62" transform="rotate(11 62 92)" />
        <ellipse
          cx="146"
          cy="92"
          rx="39"
          ry="62"
          transform="rotate(11 146 92)"
        />
        <g ref={pupils} className="pupils">
          <path d="M66 62L61 88" />
          <path d="M150 62L145 88" />
        </g>
      </g>
    </svg>
  );
}
