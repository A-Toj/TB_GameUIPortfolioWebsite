"use client";

import { motion } from "framer-motion";
import { Channel } from "@/lib/types";
import Icon from "@/components/ui/Icon";

interface Props {
  channels: Channel[];
  active: number;
  onSelect: (index: number) => void;
  onStep: (dir: 1 | -1) => void;
}

/* Shoulder button: steps one channel left or right */
function Bumper({ label, name, onClick }: { label: string; name: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={name}
      className="hidden h-8 w-12 shrink-0 place-items-center rounded-control border border-steel-400 bg-gradient-to-b from-white to-steel-200 font-display text-sm font-semibold text-steel-700 transition hover:border-steel-600 hover:text-steel-900 active:translate-y-px lg:grid"
    >
      <span aria-hidden>{label}</span>
    </button>
  );
}

export default function BladeNav({ channels, active, onSelect, onStep }: Props) {
  return (
    <nav aria-label="Dashboard channels" className="flex items-center gap-5">
      <Bumper label="LB" name="Previous channel" onClick={() => onStep(-1)} />
      <ul className="grid w-full grid-cols-6 md:flex md:w-auto md:gap-7">
        {channels.map((channel, i) => {
          const isActive = i === active;
          return (
            <li key={channel.id}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex w-full flex-col items-center gap-1 pb-2.5 pt-1 font-display transition-colors md:flex-row md:gap-2 ${
                  isActive ? "text-steel-900" : "text-steel-600 hover:text-steel-900"
                }`}
              >
                <Icon
                  name={channel.icon}
                  className={`h-[22px] w-[22px] transition-colors ${isActive ? "text-xbox-deep" : ""}`}
                />
                <span className="text-[13px] font-semibold leading-none md:text-[22px]">{channel.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="blade-underline"
                    className="absolute inset-x-1 bottom-0 h-1 rounded-full bg-gradient-to-r from-xbox-green to-xbox-deep md:inset-x-0"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <Bumper label="RB" name="Next channel" onClick={() => onStep(1)} />
    </nav>
  );
}
