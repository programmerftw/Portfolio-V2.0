"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { notebook } from "@/lib/story/notebook";
import { columnsNow, columnQueries, pileLayout } from "@/lib/story/pile-layout";
import { KeyboardSticker } from "@/components/keyboard-sticker";

const pct = (value: number) => `${(value * 100).toFixed(3)}%`;
const pileCSS = columnQueries
  .map(([columns, query]) => {
    const layout = pileLayout(notebook, columns);
    return `@media ${query}{.pile:not(.live)::before{padding-top:calc(${pct(layout.h)} + 24px)}${layout.items.map((item, index) => `.pile:not(.live) .print[data-i="${index}"]{left:${pct(item.x)};margin-top:${pct(item.y)};width:${pct(item.pw)}}`).join("")}}`;
  })
  .join("");
const firstLayout = pileLayout(notebook, 2);

export function NotebookPile() {
  const pile = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const figure = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const currentRef = useRef<number | null>(null);
  const closing = useRef(false);
  const openedFrom = useRef<HTMLElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const close = useCallback(() => {
    if (closing.current || !dialog.current?.open) return;
    closing.current = true;
    const index = currentRef.current;
    const thumbnail =
      index === null
        ? null
        : pile.current?.querySelector<HTMLElement>(`.print[data-i="${index}"]`);
    const element = figure.current;
    const done = () => {
      dialog.current?.close();
      closing.current = false;
    };
    if (!element || !thumbnail || reducedMotion()) {
      done();
      return;
    }
    const from = element.getBoundingClientRect();
    const to = thumbnail.getBoundingClientRect();
    const x = to.left + to.width / 2 - from.left - from.width / 2;
    const y = to.top + to.height / 2 - from.top - from.height / 2;
    const angle = thumbnail.style.getPropertyValue("--r") || "0deg";
    const animation = element.animate(
      [
        { transform: "none", opacity: 1 },
        {
          transform: `translate(${x}px, ${y}px) rotate(${angle}) scale(${to.width / from.width})`,
          opacity: 0.6,
        },
      ],
      { duration: 320, easing: "cubic-bezier(.4,0,.8,.2)", fill: "forwards" },
    );
    animation.finished.then(done, done);
  }, []);
  const step = useCallback((direction: number) => {
    if (closing.current) return;
    setCurrent((index) =>
      index === null
        ? null
        : (index + direction + notebook.length) % notebook.length,
    );
  }, []);

  useEffect(() => {
    const container = pile.current;
    if (!container) return;
    const pieces = Array.from(
      container.querySelectorAll<HTMLElement>(".print, .keyboard-sticker"),
    );
    const states = pieces.map((element, index) => ({
      element,
      index,
      sticker: element.classList.contains("keyboard-sticker"),
      x: 0,
      y: 0,
      r: 0,
      moved: false,
    }));
    let width = 0;
    let height = 0;
    let topZ = notebook.length;
    let columns = 0;
    let dragging = false;
    const disposers: (() => void)[] = [];
    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value));
    const place = (item: (typeof states)[number], tilt = 0) => {
      item.element.style.setProperty("--x", `${item.x}px`);
      item.element.style.setProperty("--y", `${item.y}px`);
      item.element.style.setProperty("--r", `${item.r + tilt}deg`);
    };
    const layout = () => {
      if (dragging) return;
      const nextWidth = container.clientWidth;
      if (!nextWidth) return;
      const nextColumns = columnsNow();
      const keep = columns === nextColumns && Math.abs(nextWidth - width) < 1;
      const positions = pileLayout(notebook, nextColumns);
      columns = nextColumns;
      width = nextWidth;
      height = Math.ceil(positions.h * width + 24);
      container.style.height = `${height}px`;
      states.forEach((item, index) => {
        const small = Math.min(64, width * 0.09);
        const big = Math.min(110, width * 0.2);
        const topRight = item.element.dataset.corner === "top-right";
        const position = item.sticker
          ? {
              x: (topRight ? width - small * 0.9 : -big * 0.25) / width,
              y: (topRight ? -small * 0.9 : height - big * 0.55) / width,
              pw: (big * (topRight ? 0.58 : 0.88)) / width,
              r: topRight ? 34 : -14,
            }
          : positions.items[index];
        item.element.style.setProperty("--w", `${position.pw * width}px`);
        if (!keep || !item.moved) {
          item.x = position.x * width;
          item.y = position.y * width;
          item.r = position.r;
          item.moved = false;
        }
        place(item);
      });
      container.classList.add("live");
    };
    states.forEach((item) => {
      let pointer: number | null = null;
      let startX = 0;
      let startY = 0;
      let originX = 0;
      let originY = 0;
      let targetX = 0;
      let targetY = 0;
      let moved = false;
      let cancelled = false;
      let lastX = 0;
      let lastTime = 0;
      let velocity = 0;
      let tilt = 0;
      let frame = 0;
      const update = () => {
        frame = 0;
        item.x = clamp(
          targetX,
          -item.element.offsetWidth * 0.3,
          width - item.element.offsetWidth * 0.7,
        );
        item.y = clamp(
          targetY,
          -item.element.offsetHeight * 0.3,
          height - item.element.offsetHeight * 0.7,
        );
        tilt += (clamp(velocity * 0.012, -7, 7) - tilt) * 0.18;
        velocity *= 0.86;
        place(item, reducedMotion() ? 0 : tilt);
        if (pointer !== null || Math.abs(tilt) > 0.05)
          frame = requestAnimationFrame(update);
        else {
          tilt = 0;
          place(item);
        }
      };
      const down = (event: PointerEvent) => {
        if (event.button !== 0 || dialog.current?.open) return;
        pointer = event.pointerId;
        moved = false;
        cancelled = false;
        startX = lastX = event.clientX;
        startY = event.clientY;
        lastTime = event.timeStamp;
        originX = targetX = item.x;
        originY = targetY = item.y;
        velocity = 0;
        item.element.setPointerCapture(pointer);
      };
      const move = (event: PointerEvent) => {
        if (pointer !== event.pointerId) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        if (!moved && Math.hypot(dx, dy) < 6) return;
        if (!moved) {
          moved = true;
          dragging = true;
          item.moved = true;
          if (!item.sticker) item.element.style.setProperty("--z", `${++topZ}`);
          item.element.classList.add("dragging");
        }
        velocity =
          velocity * 0.6 +
          ((event.clientX - lastX) / Math.max(1, event.timeStamp - lastTime)) *
            400;
        lastX = event.clientX;
        lastTime = event.timeStamp;
        targetX = originX + dx;
        targetY = originY + dy;
        if (!frame) frame = requestAnimationFrame(update);
      };
      const end = (event: PointerEvent) => {
        if (pointer !== event.pointerId) return;
        cancelled = event.type === "pointercancel";
        if (item.element.hasPointerCapture(pointer))
          item.element.releasePointerCapture(pointer);
        pointer = null;
        dragging = false;
        item.element.classList.remove("dragging");
        if (moved) {
          item.r += (Math.random() - 0.5) * 3;
          if (!frame) frame = requestAnimationFrame(update);
        }
      };
      const click = (event: MouseEvent) => {
        if (event.detail !== 0 && (moved || cancelled)) {
          event.preventDefault();
          event.stopPropagation();
          moved = false;
          cancelled = false;
          return;
        }
        if (item.sticker) return;
        item.element.style.setProperty("--z", `${++topZ}`);
        openedFrom.current = item.element;
        setCurrent(item.index);
      };
      item.element.addEventListener("pointerdown", down);
      item.element.addEventListener("pointermove", move);
      item.element.addEventListener("pointerup", end);
      item.element.addEventListener("pointercancel", end);
      item.element.addEventListener("click", click);
      disposers.push(() => {
        cancelAnimationFrame(frame);
        item.element.removeEventListener("pointerdown", down);
        item.element.removeEventListener("pointermove", move);
        item.element.removeEventListener("pointerup", end);
        item.element.removeEventListener("pointercancel", end);
        item.element.removeEventListener("click", click);
      });
    });
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(container);
    window.addEventListener("resize", layout);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", layout);
      disposers.forEach((dispose) => dispose());
    };
  }, []);

  useEffect(() => {
    currentRef.current = current;
    if (current === null || !dialog.current || !figure.current) return;
    const element = figure.current;
    element.getAnimations().forEach((animation) => animation.cancel());
    if (!dialog.current.open) {
      dialog.current.showModal();
      if (!reducedMotion() && openedFrom.current) {
        const from = openedFrom.current.getBoundingClientRect();
        const to = element.getBoundingClientRect();
        const x = from.left + from.width / 2 - to.left - to.width / 2;
        const y = from.top + from.height / 2 - to.top - to.height / 2;
        const angle =
          openedFrom.current.style.getPropertyValue("--r") || "0deg";
        element.animate(
          [
            {
              transform: `translate(${x}px, ${y}px) rotate(${angle}) scale(${from.width / to.width})`,
              opacity: 0.5,
            },
            { transform: "none", opacity: 1 },
          ],
          { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
      }
    } else if (!reducedMotion())
      element.animate(
        [
          { transform: "translateX(25px) rotate(1deg)", opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 280, easing: "ease-out" },
      );
  }, [current]);

  const isOpen = current !== null;
  useEffect(() => {
    if (!isOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pileCSS }} />
      <div ref={pile} className="pile" id="a-pile">
        {notebook.map((print, index) => (
          <button
            key={print.id}
            className={`print ${current === index ? "lifted" : ""}`}
            data-i={index}
            data-photo={print.id}
            aria-label={`Open photo: ${print.alt}`}
            style={
              {
                "--ar": `${print.w} / ${print.h}`,
                "--r": `${firstLayout.items[index].r}deg`,
                "--z": index + 1,
              } as CSSProperties
            }
            draggable={false}
          >
            <Image
              src={print.src}
              width={print.w}
              height={print.h}
              alt=""
              sizes="(max-width: 566px) 48vw, (max-width: 935px) 32vw, 270px"
              draggable={false}
            />
            <span className="print-caption" aria-hidden="true">
              {print.caption}
            </span>
          </button>
        ))}
        <KeyboardSticker corner="top-right" />
        <KeyboardSticker corner="bottom-left" />
      </div>
      <dialog
        ref={dialog}
        className="notebook-lightbox"
        aria-labelledby="notebook-caption"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => {
          setCurrent(null);
          currentRef.current = null;
          closing.current = false;
          openedFrom.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
        }}
      >
        <button
          className="closer-close"
          onClick={close}
          aria-label="Close photo"
        >
          <X size={24} />
        </button>
        <button
          className="closer-prev"
          onClick={() => step(-1)}
          aria-label="Previous photo"
        >
          <ChevronLeft size={26} />
        </button>
        <figure
          ref={figure}
          className="notebook-figure"
          onTouchStart={(event) => {
            swipeStart.current = {
              x: event.touches[0].clientX,
              y: event.touches[0].clientY,
            };
          }}
          onTouchEnd={(event) => {
            if (!swipeStart.current) return;
            const dx = event.changedTouches[0].clientX - swipeStart.current.x;
            const dy = event.changedTouches[0].clientY - swipeStart.current.y;
            swipeStart.current = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
              step(dx < 0 ? 1 : -1);
            else if (Math.abs(dy) > 90) close();
          }}
        >
          {current !== null && (
            <Image
              src={notebook[current].src}
              loading="eager"
              width={notebook[current].w}
              height={notebook[current].h}
              alt={notebook[current].alt}
              style={
                {
                  "--photo-ratio": notebook[current].w / notebook[current].h,
                } as CSSProperties
              }
              className={
                notebook[current].w > notebook[current].h
                  ? "landscape"
                  : "portrait"
              }
              sizes="90vw"
            />
          )}
          <figcaption id="notebook-caption" aria-live="polite">
            {current !== null && notebook[current].caption}
            <span>
              {current !== null ? current + 1 : 0} / {notebook.length}
            </span>
          </figcaption>
        </figure>
        <button
          className="closer-next"
          onClick={() => step(1)}
          aria-label="Next photo"
        >
          <ChevronRight size={26} />
        </button>
      </dialog>
    </>
  );
}
