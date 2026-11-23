import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { PORTRAIT } from "@/lib/story/portrait";

export const alt =
  "Hi, I'm Ujjwal. Building software, exploring AI, and always learning.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [bold, regular] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/pangram-extrabold.ttf")),
    readFile(join(process.cwd(), "public/fonts/pangram-compact-regular.ttf")),
  ]);
  const portrait = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 438 632" fill="none" stroke="#e39a7e" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round">${PORTRAIT.map((path: string) => `<path d="${path}"/>`).join("")}</svg>`;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#142421",
        color: "#f2eddf",
        padding: "80px 100px",
        alignItems: "center",
        gap: 110,
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <path
          d="M1080 -20C1100 155 1107 292 1080 351C1002 340 920 365 852 354C737 339 651 365 524 356C437 349 407 302 311 282"
          fill="none"
          stroke="#e39a7e"
          strokeWidth="2"
        />
      </svg>
      {/* The social image renderer requires an ordinary image element. */}
      <img
        src={`data:image/svg+xml;base64,${Buffer.from(portrait).toString("base64")}`}
        alt=""
        width={255}
        height={368}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontFamily: "Pangram",
          maxWidth: 635,
        }}
      >
        <svg
          viewBox="0 0 210 160"
          width="90"
          height="75"
          fill="none"
          stroke="#f2eddf"
          strokeWidth="6"
          style={{ marginBottom: 24 }}
        >
          <path d="M21 17C30 15 39 9 45 4M163 4C171 12 181 16 190 17" />
          <ellipse
            cx="62"
            cy="92"
            rx="39"
            ry="62"
            transform="rotate(11 62 92)"
          />
          <ellipse
            cx="146"
            cy="92"
            rx="39"
            ry="62"
            transform="rotate(11 146 92)"
          />
          <path d="M66 62L61 88M150 62L145 88" strokeLinecap="round" />
        </svg>
        <span
          style={{
            fontSize: 67,
            lineHeight: 1.1,
            fontWeight: 800,
            letterSpacing: -1,
          }}
        >
          Hi, I’m Ujjwal.
        </span>
        <span
          style={{
            fontFamily: "Compact",
            fontSize: 29,
            marginTop: 58,
            maxWidth: 490,
          }}
        >
          Building software. Exploring AI. Always learning.
        </span>
        <span
          style={{
            fontFamily: "Compact",
            fontSize: 21,
            marginTop: 22,
            opacity: 0.7,
          }}
        >
          New Delhi, India · @programmerftw
        </span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Pangram", data: bold, style: "normal", weight: 800 },
        { name: "Compact", data: regular, style: "normal", weight: 400 },
      ],
    },
  );
}
