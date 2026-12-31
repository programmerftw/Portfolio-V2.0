import type { Project } from "@/lib/portfolio";

function Attention() {
  const weights = [
    [1],
    [0.23, 0.77],
    [0.56, 0.14, 0.3],
    [0.1, 0.5, 0.32, 0.08],
    [0.26, 0.07, 0.12, 0.08, 0.47],
  ];
  return (
    <>
      <path strokeDasharray="3 6" opacity=".5" d="M48 69v88M160 121v87M273 70v87" />
      {[78, 39, 0].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path fill="var(--paper-2)" d="M48 68v8l111 54 114-53v-8" />
          <path d="M159 122v8m8-5 5-7m2 4 5-7m2 4 4-6" />
          <path fill="var(--paper)" d="M48 68 161 16l112 53-114 53Z" />
        </g>
      ))}
      {/* Project a square causal attention map onto the top sheet. */}
      <g transform="matrix(1 .47 -1 .47 161 21)" strokeWidth="1.5">
        {weights.map((cells, row) =>
          cells.map((weight, col) => (
            <rect
              key={`${row}-${col}`}
              className="attention-cell"
              x={col * 20 + 2} y={row * 20 + 2} width="16" height="16" rx="2"
              fill="var(--line)" fillOpacity={weight}
              style={{ animationDelay: `${((row * (row + 1)) / 2 + col) * 38}ms` }}
            />
          )),
        )}
        <path opacity=".45" strokeDasharray="2 5" d="M22 10h77M42 30h57M62 50h37M82 70h17" />
      </g>
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" d="M204 199c71 13 111-9 85-43l-1 12m1-12 12 5" />
      <path d="m52 29 9 10M74 21l2 12M39 45l13 4M249 28q13 1 14-14 0 13 12 14-12 0-13 13-1-12-13-13Z" />
    </>
  );
}

function Roadmap() {
  return (
    <>
      <path fill="var(--paper-2)" d="m24 183 77-19 102 35 93-23-28-81-73 9-78-26-64 17Z" />
      <path fill="var(--paper)" d="m101 164 16-86 78 26 8 95Z" />
      <path d="m61 127 19-32 8 13 23-45 30 57-41-9m-3-20 13-6 8 6 3-6M72 109l9 6 6-7m36-23 12-18 35 62" fill="var(--paper)" />
      <path d="m110 94-8 16m5-10-6 3m35-22 10 22M229 111l-7 9h14l-7-9v-8l-5 8h10l-5-8m0 17v5M245 119l-7 12h14l-7-12v17" />
      <ellipse cx="66" cy="151" rx="10" ry="5" fill="var(--line)" />
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="3" d="M66 151c22 11 27-25 57-18s-11 20 25 32c38 13 105-3 63-17s-31-23-2-39" />
      <path d="M209 109q-2-38 0-84m-8 85 17-3" />
      <path fill="var(--line)" d="M209 30c23-12 31 12 61-2l-10 17 10 11c-29 14-36-9-61 2Z" />
      <path d="M169 62a15 15 0 1 0-30-8m13-23v-8m-23 18-8-6m54 4 6-7m-1 24 11-1" />
    </>
  );
}

function PortfolioScreen() {
  return (
    <>
      <path d="M59 192q99 3 207-1M82 197l45 1m119-35c56-30 58 17 27 15" />
      <path fill="var(--paper-2)" d="m85 32 23-11 134 4q8 1 8 9l-2 109-25 13-137-2Z" />
      <path d="m222 36 22-9m-7 95v17m-5-15v17m10-21v17" />
      <rect x="77" y="32" width="148" height="125" rx="9" fill="var(--paper)" />
      <path fill="var(--hover)" d="M90 56q0-11 10-11 50-3 102 0 10 0 10 11l-1 58q0 9-10 9-56 2-101 0-10 0-10-9Z" />
      <g stroke="var(--hover-ink)" strokeWidth="4">
        <path d="m136 72-1 10m31-10-1 10m-29 11q13 16 28 0" />
      </g>
      <path d="M91 138h36m48 2h34M85 157l-28 28 155 1 12-29m-167 28v7m155-6v6l13-25-1-10" />
      <path strokeDasharray="6 5" d="M91 166h116m-122 6h119m-128 6h29m67 0h29" />
      <path d="M111 178h55m76 13c3-29 41-29 36 0Zm18-20-1 8m-11-2 29 1" />
      <path className="sketch-cursor" fill="var(--line)" d="m184 92 6 34 8-9 11 16 7-5-11-16 13-3Z" />
      <path d="m48 43 13 13M38 64l16 3m-8 20 11-6m212-22 3-11m4 18 10-6" />
    </>
  );
}

function Phone() {
  return (
    <g transform="rotate(12 160 110)">
      <rect x="106" y="15" width="104" height="192" rx="19" fill="var(--paper-2)" />
      <rect x="112" y="15" width="104" height="192" rx="19" fill="var(--paper)" />
      <rect x="119" y="22" width="90" height="178" rx="14" />
      <path d="M151 32h26" strokeWidth="7" />
      <path d="m106 64-1 13m1 6-1 13m43 95h31M80 54l-13-7m23-4-6-16m151 129 8-12m-2 23 18-4" />
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="4" d="M124 156c132-97 49-128 22-64s36 87 58 26" />
    </g>
  );
}

function Soda() {
  return (
    <>
      <g className="sketch-can">
        <g transform="rotate(-13 160 110)">
          <path fill="var(--paper)" d="M119 34v9l-9 14v119l10 16c2 10 80 10 81 0l9-16V57l-9-14v-9Z" />
          <ellipse cx="160" cy="34" rx="42" ry="8" fill="var(--paper-2)" />
          <ellipse cx="160" cy="33" rx="12" ry="3" />
          <path d="M111 59q51 10 98 0m-97 114q48 12 96 0m-89 12q37 10 84 0M118 68v20m0 51v24" />
          <path fill="var(--line)" d="M110 104q54-5 100-24v50q-53 16-100 20Z" />
          <text x="160" y="126" textAnchor="middle" transform="rotate(-9 160 116)" fontSize="34" fontWeight="800" fill="var(--paper)" stroke="none">Fizzi</text>
        </g>
      </g>
      <path d="M70 80 52 72m27-7L67 49m151-2 15-12m-7 26 17-5M72 171q13 0 13-16 0 16 12 16-12 1-12 16-1-16-13-16Z" />
      <circle cx="56" cy="125" r="8" /><circle cx="76" cy="110" r="4" />
      <circle cx="255" cy="106" r="10" /><circle cx="242" cy="134" r="5" />
    </>
  );
}

function Prediction() {
  return (
    <>
      <path d="M47 28q-4 51-1 156 130 1 231-1M36 41l11-14 10 15m205 130 16 11-16 9" />
      <g fill="var(--paper-2)">
        {[[70, 132], [90, 150], [112, 96], [122, 127], [141, 81], [168, 99], [195, 50], [210, 75], [238, 40], [249, 62]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="6" />
        ))}
      </g>
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="4" d="M58 155Q156 100 270 34" />
    </>
  );
}

function Bot() {
  return (
    <>
      <path fill="var(--paper-2)" d="M54 38h212v126H54Z" />
      <rect x="48" y="32" width="224" height="138" rx="14" fill="var(--paper)" />
      <path d="M72 52h52M72 64h34" strokeWidth="5" />
      <path fill="var(--hover)" d="M68 84h184v58H68Z" />
      <path stroke="var(--hover-ink)" d="M84 102h48M84 116h78M84 128h36m96-26h40M200 116h48" />
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="3.5" d="M92 168c18 24 48 28 78 8 22-14 41-8 58 6" />
      <circle cx="78" cy="188" r="10" fill="var(--line)" stroke="none" />
      <circle cx="108" cy="196" r="6" fill="var(--line)" stroke="none" />
      <path d="M236 188c18-2 28 14 14 22-18 10-46 4-54-10 8 2 22 0 40-12Z" fill="var(--paper-2)" />
      <path d="M40 58l-12-8m18-10-8-14m236 86 14-8m-4 22 16 2" />
    </>
  );
}

function Vday() {
  return (
    <>
      <path fill="var(--paper-2)" d="m72 78 88-42 88 42v78l-88 38-88-38Z" />
      <path fill="var(--paper)" d="M80 86v62l80 34 80-34V86L160 124Z" />
      <path d="m80 86 80 38 80-38M160 124v58" />
      <path fill="var(--line)" d="M160 54c18-28 58-8 46 24-6 16-28 34-46 48-18-14-40-32-46-48-12-32 28-52 46-24Z" />
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="3" d="M58 150c22-36 12-78 38-96 28 40 54-8 86 22 18 16 12 54 42 72" />
      <path d="M48 62q8-18 22-8m0 0q-6 14-18 10m198-4q10-16 24-6-8 16-20 10m-4 118 14 10-14 8M62 176l-12 12 14 6" />
    </>
  );
}

function Plagiarism() {
  return (
    <>
      <path fill="var(--paper-2)" d="M78 42h118v148H78Z" />
      <rect x="58" y="36" width="118" height="148" rx="6" fill="var(--paper)" />
      <path d="M76 62h82M76 80h68M76 98h74M76 116h52" strokeDasharray="5 6" />
      <g transform="translate(78 18)">
        <rect x="58" y="36" width="118" height="148" rx="6" fill="var(--paper)" />
        <path d="M76 62h82M76 80h68M76 98h74M76 116h52" />
        <path fill="var(--hover)" d="M72 132h90v28H72Z" />
        <path stroke="var(--hover-ink)" d="M84 146h66" strokeWidth="4" />
      </g>
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="3.5" d="M48 168c36-42 72-18 108-52 28-26 62-8 94 18" />
      <path d="M42 58l-12-6m16-14-8-12m236 96 12-10m-2 24 16 4" />
    </>
  );
}

function Scheduler() {
  return (
    <>
      <path fill="var(--paper-2)" d="M54 40h212v148H54Z" />
      <rect x="48" y="34" width="224" height="152" rx="12" fill="var(--paper)" />
      <path d="M70 62h180M94 48v132M142 48v132M190 48v132M238 48v132" />
      <path d="M70 90h180M70 118h180M70 146h180" opacity=".55" />
      <rect x="102" y="70" width="32" height="16" rx="3" fill="var(--line)" stroke="none" />
      <rect x="150" y="98" width="32" height="16" rx="3" fill="var(--hover)" stroke="var(--hover-ink)" />
      <rect x="198" y="126" width="32" height="16" rx="3" fill="var(--line)" stroke="none" opacity=".7" />
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="3" d="M64 176c40-28 70 8 108-18 30-20 58 4 92 12" />
      <path d="M40 56l-10-8m14-12-6-14m236 98 12-8m0 22 14 4" />
    </>
  );
}

function NightLine() {
  return (
    <>
      <path fill="var(--paper-2)" d="M36 48h248v142H36Z" />
      <path d="M48 176c38-18 52-86 96-112 52-30 92 18 136-8" />
      <path d="M44 188c42-14 58-78 104-108 48-32 90 16 132-6" opacity=".45" />
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="3.5" d="M62 168c46-52 86-18 118-62 24-32 62-18 92 8" />
      <g transform="rotate(-18 168 118)">
        <g className="sketch-board">
          <path fill="var(--paper)" d="M118 112h102l8 10-10 12H110Z" />
          <circle cx="128" cy="132" r="7" fill="var(--paper-2)" />
          <circle cx="206" cy="132" r="7" fill="var(--paper-2)" />
        </g>
      </g>
      <path d="M78 62h18M78 74h12M232 54h16M248 66h10" strokeWidth="4" />
      <path d="M40 42l-8-12m22-6 4-12m222 150 12-6m-2 18 14 4" />
    </>
  );
}

function JevDrive() {
  return (
    <>
      <path fill="var(--paper-2)" d="M34 46h252v144H34Z" />
      <path d="M46 176c36-10 48-58 92-78 50-24 86 10 138-16" />
      <path d="M42 190c40-12 54-54 98-74 52-24 88 12 140-12" opacity=".4" />
      <path d="M168 58v22M168 96v18M168 130v16" strokeDasharray="4 7" opacity=".55" />
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="3.5" d="M58 168c42-48 78-16 112-54 22-26 54-14 88 10" />
      <g className="sketch-car" transform="rotate(-14 142 132)">
        <path fill="var(--paper)" d="M88 122h86l16 10v16H80Z" />
        <path fill="var(--paper-2)" d="M112 122l12-18h40l14 18" />
        <path d="M118 112h36" />
        <circle cx="104" cy="150" r="8" fill="var(--paper-2)" />
        <circle cx="176" cy="150" r="8" fill="var(--paper-2)" />
      </g>
      <path fill="var(--paper)" d="M214 52h62v62h-62Z" />
      <g className="sketch-scores" strokeWidth="4">
        <path d="M224 68h28" />
        <path d="M224 80h40" />
        <path d="M224 92h22" />
        <path d="M224 104h36" stroke="var(--line)" />
      </g>
      <path d="M38 40l-8-12m20-4 4-12m224 148 12-6m-2 18 14 4" />
    </>
  );
}

function GenRec() {
  return (
    <>
      <path fill="var(--paper-2)" d="M40 42h118v150H40Z" />
      <rect x="34" y="36" width="118" height="150" rx="6" fill="var(--paper)" />
      <path d="M52 58h82M52 74h68M52 90h76M52 106h54" strokeDasharray="5 6" />
      <path fill="var(--hover)" d="M52 128h82v36H52Z" />
      <path stroke="var(--hover-ink)" d="M64 146h58" strokeWidth="4" />
      <g transform="translate(148 48)">
        <g className="sketch-rank-down">
          <rect x="18" y="8" width="92" height="22" rx="4" fill="var(--paper)" />
          <path d="M30 19h48" />
        </g>
        <g className="sketch-rank-up">
          <rect x="8" y="42" width="92" height="22" rx="4" fill="var(--paper-2)" />
          <path d="M20 53h52" />
        </g>
        <rect x="22" y="76" width="92" height="22" rx="4" fill="var(--paper)" />
        <rect x="12" y="110" width="92" height="22" rx="4" fill="var(--paper)" opacity=".85" />
        <path d="M34 87h44M24 121h40" />
      </g>
      <path className="sketch-trace" pathLength="1" stroke="var(--line)" strokeWidth="3.5" d="M156 168c28-18 42 8 70-16 18-16 36-6 52 8" />
      <path d="M28 48l-10-8m16-10-6-14m246 138 12-6m-2 20 14 4" />
    </>
  );
}

const sketches = {
  attention: Attention,
  roadmap: Roadmap,
  portfolio: PortfolioScreen,
  iphone: Phone,
  soda: Soda,
  prediction: Prediction,
  bot: Bot,
  vday: Vday,
  plagiarism: Plagiarism,
  scheduler: Scheduler,
  nightline: NightLine,
  jevdrive: JevDrive,
  genrec: GenRec,
};

export function ProjectSketch({ visual }: { visual: Project["visual"] }) {
  const Sketch = sketches[visual];
  return (
    <svg
      className="project-sketch"
      viewBox="0 0 320 220"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Sketch />
    </svg>
  );
}
