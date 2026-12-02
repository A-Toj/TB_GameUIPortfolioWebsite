"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillTree } from "@/lib/data";
import { ICONS } from "./skillIcons";

const CENTER = 500;
const RING_R = 150;
const RING_W = 26;
const ROOT_R = 210;
const ROOT_NODE_R = 22;
const NODE_BASE = 40;

const N = skillTree.length;
const SEG = 360 / N;
const GAP_DEG = 7;
const DRAWN = SEG - GAP_DEG;
const CIRC = 2 * Math.PI * RING_R;
const ARC_LEN = (DRAWN / 360) * CIRC;

const GRAY = "#8b9296";
const GRAY_SOFT = "#c6cbcd";

// Per-branch color palette
const BRANCH_COLORS: Record<string, { main: string; deep: string }> = {
  frontend:     { main: "#2196f3", deep: "#1565c0" },
  backend:      { main: "#2196f3", deep: "#1565c0" },
  fullstack:    { main: "#2196f3", deep: "#1565c0" },
  cybersecurity:{ main: "#ef5350", deep: "#c62828" },
  it:           { main: "#ef5350", deep: "#c62828" },
  cloud:        { main: "#1f9e12", deep: "#107c10" },
  server:       { main: "#1f9e12", deep: "#107c10" },
  ems:          { main: "#f08a24", deep: "#b45309" },
};

function branchColor(id: string) {
  return BRANCH_COLORS[id] ?? { main: "#1f9e12", deep: "#107c10" };
}

const SPRING = { type: "spring", stiffness: 200, damping: 20, mass: 0.7 } as const;

function polar(r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [CENTER + r * Math.cos(a), CENTER + r * Math.sin(a)];
}
const baseAngle = (i: number) => -90 + i * SEG;

function sectorPath(i: number, rInner: number, rOuter: number, spanDeg: number): string {
  const a0 = baseAngle(i) - spanDeg / 2;
  const a1 = baseAngle(i) + spanDeg / 2;
  const [x0o, y0o] = polar(rOuter, a0);
  const [x1o, y1o] = polar(rOuter, a1);
  const [x1i, y1i] = polar(rInner, a1);
  const [x0i, y0i] = polar(rInner, a0);
  return `M ${x0o} ${y0o} A ${rOuter} ${rOuter} 0 0 1 ${x1o} ${y1o} L ${x1i} ${y1i} A ${rInner} ${rInner} 0 0 0 ${x0i} ${y0i} Z`;
}

function fanPositions(
  i: number,
  n: number,
  radius: number,
  spreadMax: number,
  step: number
): [number, number][] {
  const a = baseAngle(i);
  const spread = n <= 1 ? 0 : Math.min(spreadMax, (n - 1) * step);
  return Array.from({ length: n }, (_, j) => {
    const ang = n <= 1 ? a : a - spread / 2 + (j * spread) / (n - 1);
    return polar(radius, ang);
  });
}

function Pips({ level, color }: { level: number; color: string }) {
  return (
    <span className="ml-auto flex shrink-0 items-center gap-1">
      <span className="sr-only">level {level} of 3</span>
      {[1, 2, 3].map((p) => (
        <span
          key={p}
          aria-hidden
          className={`h-2 w-2 rounded-full ${p <= level ? "" : "bg-steel-300"}`}
          style={p <= level ? { backgroundColor: color } : undefined}
        />
      ))}
    </span>
  );
}

export default function SkillTree() {
  const [activeId, setActiveId] = useState(skillTree[0].id);
  const active = skillTree.find((b) => b.id === activeId) ?? skillTree[0];
  const activeColor = branchColor(active.id);

  return (
    <div className="panel p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-steel-600">
        <span>Hover or pick a branch to expand it</span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full" style={{ border: "2px solid #2196f3" }} />
          dev
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full" style={{ border: "2px solid #ef5350" }} />
          security
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full" style={{ border: "2px solid #1f9e12" }} />
          infra
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full" style={{ border: "2px solid #f08a24" }} />
          care
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full border-2 border-dashed border-steel-500" />
          learning
        </span>
      </div>

      <div className="mt-2 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
        {/* radial hub */}
        <div className="relative mx-auto w-full max-w-[min(540px,calc(100dvh-330px))] min-w-[min(100%,320px)]">
          <svg
            viewBox="25 25 950 950"
            className="h-auto w-full select-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="nodeGloss" cx="50%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#fafbfb" />
                <stop offset="100%" stopColor="#e6eaeb" />
              </radialGradient>
            </defs>

            {/* ring segments */}
            {skillTree.map((b, i) => {
              const on = b.id === activeId;
              const { main } = branchColor(b.id);
              return (
                <circle
                  key={`seg-${b.id}`}
                  cx={CENTER}
                  cy={CENTER}
                  r={RING_R}
                  fill="none"
                  stroke={on ? main : GRAY_SOFT}
                  strokeWidth={on ? RING_W + 6 : RING_W}
                  opacity={on ? 1 : 0.85}
                  strokeDasharray={`${ARC_LEN} ${CIRC - ARC_LEN}`}
                  transform={`rotate(${baseAngle(i) - DRAWN / 2} ${CENTER} ${CENTER})`}
                  pointerEvents="none"
                  style={{
                    transition: "stroke 0.3s ease, stroke-width 0.3s ease, opacity 0.3s ease",
                  }}
                />
              );
            })}

            {/* center hub */}
            <circle cx={CENTER} cy={CENTER} r={RING_R - RING_W / 2 - 6} fill="#ffffff" />
            <text
              x={CENTER}
              y={CENTER + 15}
              textAnchor="middle"
              className="font-display"
              fontWeight={600}
              fontSize={46}
              fill="#181c1e"
              letterSpacing="4"
            >
              SKILLS
            </text>

            {/* branches */}
            {skillTree.map((b, i) => {
              const on = b.id === activeId;
              const { main, deep } = branchColor(b.id);
              const a = baseAngle(i);
              const [r0x, r0y] = polar(RING_R + RING_W / 2, a);
              const [rx, ry] = polar(ROOT_R, a);
              const n = b.skills.length;
              const positions = on
                ? fanPositions(i, n, 420, 70, 17.5)
                : fanPositions(i, n, 325, 40, 10);
              const delayFor = (j: number) => (on ? 0.04 + j * 0.05 : (n - 1 - j) * 0.03);

              return (
                <motion.g
                  key={`branch-${b.id}`}
                  animate={{ opacity: on ? 1 : 0.62 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{ pointerEvents: "none" }}
                >
                  {/* skill connectors */}
                  {b.skills.map((s, j) => (
                    <motion.line
                      key={`l-${s.name}`}
                      x1={rx}
                      y1={ry}
                      // initial={false}: render at the target x2/y2 on mount instead of
                      // springing from the SVG origin (0,0) — that mount animation made the
                      // lines splay out from the top-left corner on a fresh production load.
                      initial={false}
                      animate={{ x2: positions[j][0], y2: positions[j][1], stroke: on ? deep : GRAY }}
                      transition={{ ...SPRING, delay: delayFor(j) }}
                      strokeWidth={on ? 2.5 : 1.5}
                    />
                  ))}

                  {/* skill nodes */}
                  {b.skills.map((s, j) => (
                    <g
                      key={`n-${s.name}`}
                      style={{
                        transform: `translate(${positions[j][0]}px, ${positions[j][1]}px)`,
                        transition: "transform 0.45s cubic-bezier(0.2,0.7,0.2,1)",
                      }}
                    >
                      <g
                        style={{
                          transform: `scale(${on ? 1 : 0.62})`,
                          transformBox: "fill-box",
                          transformOrigin: "center",
                          transition: "transform 0.3s ease, color 0.25s ease",
                          color: on ? deep : GRAY,
                          cursor: "pointer",
                        }}
                      >
                        <circle
                          cx={0}
                          cy={0}
                          r={NODE_BASE + 5}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          opacity={0.22}
                        />
                        <circle
                          cx={0}
                          cy={0}
                          r={NODE_BASE}
                          fill="url(#nodeGloss)"
                          stroke="currentColor"
                          strokeWidth={3}
                          strokeDasharray={s.level >= 2 ? undefined : "5 5"}
                        />
                        <ellipse
                          cx={0}
                          cy={-NODE_BASE * 0.42}
                          rx={NODE_BASE * 0.6}
                          ry={NODE_BASE * 0.28}
                          fill="#ffffff"
                          opacity={0.5}
                        />
                        <g
                          transform="translate(-24 -24) scale(2)"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          dangerouslySetInnerHTML={{ __html: ICONS[s.icon] ?? "" }}
                        />
                      </g>
                    </g>
                  ))}

                  {/* ring -> root connector */}
                  <motion.line
                    x1={r0x}
                    y1={r0y}
                    initial={false}
                    animate={{ x2: rx, y2: ry, stroke: on ? main : GRAY }}
                    transition={{ duration: 0.3 }}
                    strokeWidth={on ? 3 : 2}
                  />
                  {/* root bud */}
                  <motion.circle
                    cx={rx}
                    cy={ry}
                    initial={false}
                    animate={{ r: ROOT_NODE_R, stroke: on ? deep : GRAY }}
                    transition={{ duration: 0.3 }}
                    fill="#ffffff"
                    strokeWidth={on ? 3 : 2}
                    whileHover={{ scale: 1.1 }}
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  />
                  <text
                    x={rx}
                    y={ry + 4}
                    textAnchor="middle"
                    className="font-display"
                    fontWeight={700}
                    fontSize={13}
                    fill={on ? deep : "#545b5f"}
                    style={{ pointerEvents: "none" }}
                  >
                    {b.monogram}
                  </text>
                </motion.g>
              );
            })}

            {/* Single topmost hover layer: one gapless wedge per branch covering
                the whole annulus. Rendered last so it sits above all the visual
                art — the expanded active branch can never occlude a neighbor's
                hover target, which previously left the side panel "stuck". */}
            {skillTree.map((b, i) => (
              <path
                key={`hit-${b.id}`}
                d={sectorPath(i, 130, 470, SEG)}
                fill="transparent"
                pointerEvents="all"
                style={{ cursor: "pointer" }}
                // onMouseMove re-asserts the branch on every pointer move, so a
                // missed mouseenter (fast movement, or re-entering from the center
                // hole / outer corners) can never leave the side panel "stuck".
                // Setting the same id is a no-op in React, so this is free.
                onMouseEnter={() => setActiveId(b.id)}
                onMouseMove={() => setActiveId(b.id)}
                onClick={() => setActiveId(b.id)}
              />
            ))}
          </svg>
        </div>

        {/* info panel: branch picker for keyboard, touch and screen readers, then the skills */}
        <div className="w-full lg:w-[400px] lg:shrink-0">
          <div role="group" aria-label="Skill branches" className="flex flex-wrap gap-1.5">
            {skillTree.map((b) => {
              const on = b.id === activeId;
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActiveId(b.id)}
                  className={`rounded-control border px-2.5 py-1 text-sm font-medium transition-colors ${
                    on ? "text-white" : "border-steel-300 bg-white text-steel-700 hover:border-steel-500"
                  }`}
                  style={on ? { backgroundColor: branchColor(b.id).deep, borderColor: branchColor(b.id).deep } : undefined}
                >
                  {b.name}
                </button>
              );
            })}
          </div>
          <div aria-live="polite" className="mt-4 min-h-[292px] border-t border-steel-300 pt-4">
            <div key={active.id} className="enter [--from:0px]">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-control font-display text-xs font-semibold text-white"
                    style={{
                      background: `linear-gradient(to bottom right, ${activeColor.main}, ${activeColor.deep})`,
                    }}
                  >
                    {active.monogram}
                  </span>
                  <div>
                    <h2 className="font-display text-[22px] font-semibold leading-tight text-steel-900">
                      {active.name}
                    </h2>
                    <p className="text-sm text-steel-600">
                      {active.tagline}
                    </p>
                  </div>
                </div>
                <ul className="mt-4 space-y-0.5">
                  {active.skills.map((s) => (
                    <li key={s.name} className="flex h-11 items-center gap-3">
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-control border border-steel-300 bg-white"
                        style={{ color: activeColor.deep }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          dangerouslySetInnerHTML={{ __html: ICONS[s.icon] ?? "" }}
                        />
                      </span>
                      <span className="truncate text-[15px] text-steel-800">{s.name}</span>
                      {s.note && (
                        <span className="shrink-0 rounded bg-steel-200 px-1.5 py-0.5 text-xs font-medium text-steel-700">
                          {s.note}
                        </span>
                      )}
                      <Pips level={s.level} color={activeColor.deep} />
                    </li>
                  ))}
                </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
