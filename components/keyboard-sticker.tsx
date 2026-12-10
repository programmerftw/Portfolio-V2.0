"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { createKeyboardSound } from "@/lib/story/keyboard-sound";

const letterRow = (text: string, units = 1): [string, number][] =>
  Array.from(text, (label) => [label, units]);
const rows: [string, number][][] = [
  [["esc", 1], ...letterRow("1234567890"), ["⌫", 1]],
  [["tab", 1.2], ...letterRow("QWERTYUIOP", 0.94), ["\\", 1.4]],
  [["caps", 1.4], ...letterRow("ASDFGHJKL"), ["↵", 1.6]],
  [["shift", 1.8], ...letterRow("ZXCVBNM,."), ["↑", 1.2]],
  [
    ["ctrl", 1.2], ["⌘", 1], ["alt", 1.2], ["", 5.2],
    ["alt", 1.2], ["fn", 1.2], ["←", 1],
  ],
];
const keys = rows.flatMap((row, rowIndex) => {
  let x = 13;
  return row.map(([label, units], index) => {
    const key = {
      id: `${rowIndex}-${index}`,
      label,
      x,
      y: 15 + rowIndex * 17,
      w: units * 18 - 3,
    };
    x += units * 18;
    return key;
  });
});
const typingKeys = keys.filter((key) => /^[A-Z]$/.test(key.label));

export function KeyboardSticker({
  corner,
}: {
  corner: "top-right" | "bottom-left";
}) {
  const helpId = useId();
  const [pressed, setPressed] = useState<Set<string>>(() => new Set());
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const sound = useRef<ReturnType<typeof createKeyboardSound> | null>(null);
  const pointerKey = useRef<string | null>(null);
  const nextKey = useRef(0);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.clear();
      sound.current?.dispose();
      sound.current = null;
    };
  }, []);

  const press = (id: string) => {
    sound.current ??= createKeyboardSound();
    sound.current.press();
    clearTimeout(timers.current.get(id));
    setPressed((current) => new Set(current).add(id));
    timers.current.set(
      id,
      setTimeout(() => {
        timers.current.delete(id);
        setPressed((current) => {
          const released = new Set(current);
          released.delete(id);
          return released;
        });
      }, 90),
    );
  };

  const keyAt = (target: EventTarget | null) =>
    target instanceof Element
      ? target.closest("[data-key]")?.getAttribute("data-key") ?? null
      : null;

  return (
    <button
      type="button"
      className={`sticker keyboard-sticker keyboard-${corner}`}
      data-corner={corner}
      aria-label="Play mechanical keyboard"
      aria-describedby={helpId}
      title="Click to hear the keys"
      style={
        { "--r": corner === "top-right" ? "34deg" : "-14deg" } as CSSProperties
      }
      draggable={false}
      onPointerDown={(event) => {
        pointerKey.current = keyAt(event.target);
      }}
      onClick={(event) => {
        const id =
          event.detail > 0 ? keyAt(event.target) || pointerKey.current : null;
        pointerKey.current = null;
        press(id || typingKeys[nextKey.current++ % typingKeys.length].id);
      }}
      onKeyDown={(event) => {
        if (
          event.ctrlKey || event.metaKey || event.altKey ||
          event.key.length !== 1 || event.key === " "
        ) return;
        const key = keys.find((item) => item.label === event.key.toUpperCase());
        if (key) {
          event.preventDefault();
          press(key.id);
        }
      }}
    >
      <span className="sr-only" id={helpId}>
        Click a key, or focus the keyboard and press Enter, Space, or a letter,
        to hear the keys.
      </span>
      <span className="sticker-art">
        <svg viewBox="0 0 240 115" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 24L235 24L235 99Q236 108 226 109L15 109Q5 108 5 100Z" fill="var(--paper-2)" />
            <path d="M15 5Q116 2 226 5Q236 6 236 15L235 92Q235 101 226 101L15 101Q4 101 5 92L5 15Q4 5 15 5Z" fill="var(--paper)" />
            <path d="M17 104L223 104" strokeWidth="1.5" />
          </g>
          {keys.map((key) => (
            <g key={key.id} data-key={key.id} className={`keyboard-key ${pressed.has(key.id) ? "pressed" : ""}`}>
              <rect x={key.x} y={key.y + 3} width={key.w} height="12" rx="2.5" fill="var(--ink)" />
              <g className="keyboard-key-cap">
                <rect className={`keyboard-key-face ${key.label === "esc" || key.label === "↵" ? "keyboard-accent" : ""}`} x={key.x} y={key.y} width={key.w} height="12" rx="2.5" stroke="var(--ink)" strokeWidth="1.3" />
                <text x={key.x + key.w / 2} y={key.y + 7.8} textAnchor="middle" fill="var(--ink)" fontSize={key.label.length > 1 ? "4.8" : "6.2"} fontFamily="monospace">{key.label}</text>
                {key.label === "" && <path d={`M${key.x + 15} ${key.y + 8}H${key.x + key.w - 15}`} stroke="var(--ink)" strokeWidth="1" />}
              </g>
            </g>
          ))}
        </svg>
      </span>
    </button>
  );
}
