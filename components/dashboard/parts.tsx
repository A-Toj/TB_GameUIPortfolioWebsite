import { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-control border border-steel-300 bg-white px-2.5 py-1 text-sm leading-tight text-steel-700">
      {children}
    </span>
  );
}

export function Bullets({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((text) => (
        <li key={text} className="flex gap-3 text-[15px] leading-relaxed text-steel-700">
          <span aria-hidden className="mt-[9px] h-[7px] w-[7px] shrink-0 rotate-45 bg-xbox-deep" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
