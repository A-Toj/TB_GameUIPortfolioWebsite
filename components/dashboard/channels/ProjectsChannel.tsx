"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { projects } from "@/lib/data";
import Icon from "@/components/ui/Icon";
import { Bullets, Chip } from "../parts";

export default function ProjectsChannel() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects[active];
  const count = projects.length;

  // Standard tab keys. preventDefault tells the shell not to switch channels too.
  const onKeyDown = (e: KeyboardEvent) => {
    const targets: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: count - 1 };
    const next = targets[e.key];
    if (next === undefined || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const i = (next + count) % count;
    setActive(i);
    tabs.current[i]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Projects" className="shelf" onKeyDown={onKeyDown}>
        {projects.map((p, i) => {
          const selected = i === active;
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={selected}
              aria-controls="project-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              data-rel={Math.min((i - active + count) % count, 4)}
              className="cover text-left"
            >
              <span className="cover-frame absolute inset-0 flex flex-col overflow-hidden rounded-panel border-[3px] border-white bg-steel-800 shadow-panel transition-colors">
                <span className="relative min-h-0 flex-1 overflow-hidden">
                {p.image ? (
                  <img
                    src={p.image.src}
                    srcSet={p.image.srcSet}
                    sizes="(min-width: 768px) 32vw, 50vw"
                    alt=""
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                ) : (
                  <span className="absolute inset-0 grid place-items-center bg-gradient-to-b from-[#1f8f1f] to-[#0b5a0b] text-white">
                    {p.cover && (
                      <img src={p.cover.src} srcSet={p.cover.srcSet} sizes="(min-width: 768px) 32vw, 50vw" alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                    )}
                    <span className="relative grid h-14 w-14 place-items-center rounded-full bg-steel-900/75 md:h-32 md:w-32">
                      <Icon name={p.icon} className="h-7 w-7 md:h-16 md:w-16" />
                    </span>
                  </span>
                )}
                <span aria-hidden className="cover-haze absolute inset-0 bg-steel-300 opacity-0" />
                </span>
                <span className="cover-title px-3 py-2 font-display font-semibold leading-tight text-white md:truncate md:px-4">
                  {p.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="project-panel"
        aria-labelledby={`tab-${project.id}`}
        tabIndex={0}
        className="panel relative z-10 mt-5 p-5 sm:p-6 lg:min-h-[232px]"
      >
          <div
            key={project.id}
            className="enter [--from:12px] grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10"
          >
            <div className="flex flex-col items-start">
              <h2 className="font-display text-[30px] font-semibold leading-tight text-steel-900">{project.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-steel-700">{project.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </div>
            <div>
              <Bullets items={project.highlights} />
              <div className="mt-5 flex flex-wrap gap-3">
                {/* The first link is the main action; the rest are plain */}
                {project.links.map((link, i) =>
                  link.download ? (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-label={`${link.label}: ${project.title} installer`}
                      className={i === 0 ? "btn-primary" : "btn-plain"}
                    >
                      <Icon name="download" className="h-[18px] w-[18px]" />
                      {link.label}
                    </a>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${link.label}: ${project.title} (opens in a new tab)`}
                      className={i === 0 ? "btn-primary" : "btn-plain"}
                    >
                      {link.label}
                      <Icon name="external" className="h-4 w-4" />
                    </a>
                  )
                )}
              </div>
              {project.note && <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-steel-600">{project.note}</p>}
            </div>
          </div>
      </div>
    </div>
  );
}
