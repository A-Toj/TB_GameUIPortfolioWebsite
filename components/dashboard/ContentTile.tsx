"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  title: string;
  /** Short label above the title. */
  label: string;
  /** What activating the tile does, shown at the bottom. */
  action: string;
  onClick: () => void;
  media?: ReactNode;
  children?: ReactNode;
}

/* Home tile: the whole surface is one button */
export default function ContentTile({ title, label, action, onClick, media, children }: Props) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="panel group relative flex flex-col overflow-hidden transition-shadow hover:shadow-lift"
    >
      {media}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-medium text-xbox-deep">{label}</p>
        <h2 className="font-display text-[22px] font-semibold leading-tight text-steel-900">{title}</h2>
        {children && <div className="mt-2 text-[15px] leading-relaxed text-steel-700">{children}</div>}
        <p className="mt-auto pt-4 text-sm font-semibold text-xbox-deep group-hover:underline">{action}</p>
      </div>

      {/* Hover light sweep */}
      <div className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 group-hover:animate-[sweep_0.8s_ease] group-hover:opacity-100" />

      <button
        type="button"
        onClick={onClick}
        aria-label={`${title}. ${action}`}
        className="absolute inset-0 rounded-panel -outline-offset-4"
      />
    </motion.div>
  );
}
