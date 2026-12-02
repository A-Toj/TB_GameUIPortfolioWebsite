import type { IconName } from "@/components/ui/Icon";

export type ChannelId =
  | "home"
  | "projects"
  | "experience"
  | "skills"
  | "about"
  | "contact";

export interface Channel {
  id: ChannelId;
  label: string;
  icon: IconName;
}

export interface ProjectLink {
  label: string;
  href: string;
  /** A file download (stays in this tab) rather than a page link. */
  download?: boolean;
}

export interface Project {
  id: string;
  title: string;
  stack: string[];
  blurb: string;
  highlights: string[];
  /** Cover glyph (see components/ui/Icon.tsx) and photo, used when there is no screenshot. */
  icon: IconName;
  cover?: { src: string; srcSet: string };
  image?: { src: string; srcSet: string; alt: string };
  links: ProjectLink[];
  /** Small print under the buttons. */
  note?: string;
}

export interface Role {
  title: string;
  org: string;
  location: string;
  period: string;
  points: string[];
}

export interface SkillNode {
  name: string;
  level: 1 | 2 | 3;
  note?: string;
  icon: string;
}

export interface SkillBranch {
  id: string;
  name: string;
  monogram: string;
  tagline: string;
  skills: SkillNode[];
}
