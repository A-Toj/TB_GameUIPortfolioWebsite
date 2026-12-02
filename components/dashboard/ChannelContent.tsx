"use client";

import dynamic from "next/dynamic";
import { ChannelId } from "@/lib/types";
import HomeChannel from "./channels/HomeChannel";
import ProjectsChannel from "./channels/ProjectsChannel";
import ExperienceChannel from "./channels/ExperienceChannel";
import AboutChannel from "./channels/AboutChannel";
import ContactChannel from "./channels/ContactChannel";

// Code-split: the skill tree (SVG tree + icon map) only loads when the skills
// channel is opened, keeping it out of the first-load JS bundle. The placeholder
// holds its height so the footer doesn't jump.
const SkillTree = dynamic(() => import("./SkillTree"), {
  ssr: false,
  loading: () => <div className="panel min-h-[520px]" />,
});

export default function ChannelContent({ id, go }: { id: ChannelId; go: (id: ChannelId) => void }) {
  switch (id) {
    case "home":
      return <HomeChannel go={go} />;
    case "projects":
      return <ProjectsChannel />;
    case "experience":
      return <ExperienceChannel />;
    case "skills":
      return <SkillTree />;
    case "about":
      return <AboutChannel />;
    case "contact":
      return <ContactChannel />;
  }
}
