"use client";

import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { channels } from "@/lib/data";
import { ChannelId } from "@/lib/types";
import BladeNav from "./BladeNav";
import GamertagBar from "./GamertagBar";
import ChannelContent from "./ChannelContent";

export default function DashboardShell() {
  // dir is 1 or -1 after a switch, 0 on first load (which should not animate).
  const [[index, dir], setView] = useState<[number, number]>([0, 0]);
  const main = useRef<HTMLElement>(null);

  const select = useCallback((next: number) => {
    setView(([current]) => [next, next >= current ? 1 : -1]);
    window.scrollTo({ top: 0 });
  }, []);

  const step = useCallback((delta: 1 | -1) => {
    setView(([current]) => [(current + delta + channels.length) % channels.length, delta]);
    window.scrollTo({ top: 0 });
  }, []);

  // Used by links inside a channel. The clicked control is about to unmount, so
  // focus moves to the new content instead of being lost.
  const go = useCallback(
    (id: ChannelId) => {
      select(channels.findIndex((c) => c.id === id));
      main.current?.focus({ preventScroll: true });
    },
    [select]
  );

  // Console-style navigation: left/right between channels, Escape for home.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Leave browser shortcuts (Alt+Left is "back") and handled keys alone.
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Escape") select(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [select, step]);

  const channel = channels[index];

  return (
    // reducedMotion="user" also covers Framer's JavaScript animations, which the
    // reduced-motion CSS rule cannot reach.
    <MotionConfig reducedMotion="user">
      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-7xl flex-col px-4 pb-4 pt-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <p className="font-display text-lg font-semibold text-steel-700">
            tanroj<span className="text-xbox-deep"> {"//"} </span>dashboard
          </p>
          <GamertagBar />
        </header>

        <div className="mt-5">
          <BladeNav channels={channels} active={index} onSelect={select} onStep={step} />
        </div>

        {/* Announces the active channel to screen readers, since channel
            switching happens client-side with no page navigation. */}
        <div aria-live="polite" className="sr-only">
          {channel.label} channel
        </div>

        <main
          ref={main}
          id="main-content"
          tabIndex={-1}
          className="relative flex flex-1 flex-col pb-8 pt-5 outline-none lg:justify-center"
        >
          {/* A CSS entrance on a keyed element: the new channel is in the page at once,
              so a throttled or background window can never stall on the old one. */}
          <div
            key={channel.id}
            className={dir ? "enter" : undefined}
            style={{ "--from": `${dir * 48}px` } as CSSProperties}
          >
            {channel.id !== "home" && <h1 className="sr-only">{channel.label}</h1>}
            <ChannelContent id={channel.id} go={go} />
          </div>
        </main>

        <footer className="flex items-center justify-between gap-4 rounded-control bg-steel-800 px-4 py-1.5 text-sm text-steel-100">
          <div className="flex items-center gap-6">
            <span className="hidden items-center gap-2 md:flex">
              <kbd className="rounded bg-steel-600 px-1.5 font-sans text-white">←</kbd>
              <kbd className="rounded bg-steel-600 px-1.5 font-sans text-white">→</kbd>
              Switch channel
            </span>
            <button
              type="button"
              onClick={() => go("home")}
              className="flex items-center gap-2 rounded-control py-1 hover:text-white"
            >
              <span
                aria-hidden
                className="grid h-5 w-5 place-items-center rounded-full bg-[#b3261e] text-xs font-semibold text-white"
              >
                B
              </span>
              Home
            </button>
          </div>
          <span>© {new Date().getFullYear()} Tanroj Billing</span>
        </footer>
      </div>
    </MotionConfig>
  );
}
