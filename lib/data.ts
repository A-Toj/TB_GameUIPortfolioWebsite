import { Channel, Project, Role, SkillBranch } from "./types";

// Prefix a /public path with the GitHub Pages basePath when deployed (empty
// locally). Use for any raw asset URL — images, resume, etc.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

// A photo exported at several widths; the browser picks the sharpest one it needs.
export interface Picture {
  src: string;
  srcSet: string;
}
const picture = (name: string, widths: number[]): Picture => ({
  src: asset(`/images/${name}-${widths[0]}.webp`),
  srcSet: widths.map((w) => `${asset(`/images/${name}-${w}.webp`)} ${w}w`).join(", "),
});

// Photos, re-exported from the full-resolution originals at 1x and 2x.
export const media = {
  avatar: picture("avatar", [96, 192]), // gamertag bar
  profile: picture("profile", [480, 960]), // home center piece (the LCP image)
  about: picture("about", [1200, 2400]),
  contact: picture("contact", [720, 1440]),
};

export const profile = {
  gamertag: "Tanroj Billing",
  tagline: "Cybersecurity • Full-Stack Developer • EMT",
  location: "Turlock, CA",
  status: "Online",
  gamerscore: 2026, // graduation year, reimagined as a gamerscore
  email: "tanrojb@gmail.com",
  phone: "(209) 216-8047",
  github: "https://github.com/A-Toj",
  linkedin: "https://www.linkedin.com/in/tanroj-billing-97a4bb37a",
  resume: asset("/resume.pdf"), // drop a PDF into /public to enable
  bio:
    "Computer Science graduate with a Cybersecurity concentration (CSU Stanislaus) and " +
    "hands-on experience in secure web development, relational database design, and IT " +
    "support. Comfortable across the full stack, from planning to deployment. Holds the " +
    "Google IT Support Professional Certificate, and is also a Nationally Registered EMT.",
};

export const channels: Channel[] = [
  { id: "home", label: "home", icon: "home" },
  { id: "projects", label: "projects", icon: "grid" },
  { id: "experience", label: "experience", icon: "briefcase" },
  { id: "skills", label: "skills", icon: "zap" },
  { id: "about", label: "about", icon: "user" },
  { id: "contact", label: "contact", icon: "mail" },
];

// The first project is the one featured on the home channel.
export const projects: Project[] = [
  {
    id: "pinboard",
    title: "Pinboard",
    stack: ["Electron", "JavaScript", "HTML Canvas", "Node.js"],
    blurb:
      "A desktop whiteboard where photos hang as polaroids that swing as you move them. A whole " +
      "board exports to a single HTML file that anyone can open in a browser.",
    highlights: [
      "Canvas engine with spring and pendulum physics and no runtime libraries. A stress test with 150 photos and 1,000 pen strokes ran at about 70 frames per second.",
      "Photos flip over to show notes and clickable links on the back, and washi-tape titles label each group.",
      "Strategy-game camera: edge scrolling, a lock that follows an item, and a minimap for jumping around the board.",
      "Sandboxed renderer, strict Content Security Policy, and validation of every board file before it opens.",
    ],
    icon: "image",
    image: {
      ...picture("pinboard", [480, 960, 1920]),
      alt: "Pinboard showing a coast trip board with a tape title, pinned polaroids (one flipped to its written back), sticky notes and a minimap",
    },
    links: [
      {
        label: "Download for Windows",
        href: "https://github.com/A-Toj/pinboard/releases/latest/download/Pinboard-Setup.exe",
        download: true,
      },
      { label: "Open the demo board", href: asset("/demos/pinboard.html") },
      { label: "View on GitHub", href: "https://github.com/A-Toj/pinboard" },
    ],
    note:
      "Windows 10 or 11, 64-bit installer, about 120 MB, signed by Tanroj Billing. Windows may still " +
      "show a SmartScreen warning for a new release: check the publisher, then choose More info and Run anyway.",
  },
  {
    id: "home-server",
    title: "Home Server Network",
    stack: ["Proxmox", "Ubuntu Server", "Docker", "Tailscale", "Immich"],
    blurb:
      "A self-hosted home lab on a mini PC. Proxmox runs an Ubuntu server VM with Docker, " +
      "reachable from anywhere over Tailscale with nothing exposed to the internet.",
    highlights: [
      "Hosts a private photo library (Immich) on a dedicated drive passed through to the VM, with VM snapshots at each milestone.",
      "Hardened access: SSH keys only and only over Tailscale, a firewall on the VM, and phone alerts for SSH logins.",
      "Tailscale access rules let a friend reach the photo library and nothing else on the network.",
      "Documented in step-by-step guides for every phase, plus a routine for keeping everything updated.",
    ],
    icon: "server",
    cover: picture("cover-cliff", [880, 1600]),
    links: [{ label: "View on GitHub", href: "https://github.com/A-Toj/home-server-network" }],
  },
  {
    id: "photo-assistant",
    title: "Photo Assistant",
    stack: ["Python", "FastAPI", "Claude Agent SDK", "Docker"],
    blurb:
      "A private chat app for the home server's photo library. Ask in plain English and a " +
      "Claude agent searches the photos and builds albums.",
    highlights: [
      "Locked-down agent: six photo tools with no delete or edit, and every built-in shell, file and web tool turned off.",
      "People sign in with their own photo accounts, so the agent only ever sees their photos. Sessions are stored encrypted.",
      "Audit log, message limits and phone alerts for suspicious activity, covered by 35 automated tests.",
    ],
    icon: "images",
    image: {
      src: asset("/images/photo-assistant.webp"),
      srcSet: `${asset("/images/photo-assistant.webp")} 800w`,
      alt: "The Photo Assistant chat showing three matching photos for the request show me photos with a hat",
    },
    links: [{ label: "View on GitHub", href: "https://github.com/A-Toj/photo-assistant" }],
  },
  {
    id: "car-dealership",
    icon: "database",
    cover: picture("cover-coast", [880, 1600]),
    title: "Car Dealership Database System",
    stack: ["PHP", "MariaDB", "SQL", "JavaScript"],
    blurb:
      "A 16-table MariaDB relational database with a PHP/CSS web interface modeling a full " +
      "car-dealership operation: inventory, customers, sales, appointments, financing, and " +
      "manufacturer data.",
    highlights: [
      "Built a multi-filter vehicle search and a browser-based query console supporting SELECT, INSERT, UPDATE, and DELETE against the live database.",
      "Reduced SQL-injection exposure by replacing free-text inputs with constrained dropdown filters.",
      "Designed subtype tables (gas / hybrid / electric), a ternary sales relationship, and many-to-many feature mappings from an original ER diagram.",
    ],
    links: [{ label: "View on GitHub", href: profile.github }],
  },
  {
    id: "terraria-agent",
    icon: "bot",
    cover: picture("cover-dusk", [880, 1600]),
    title: "Terraria AI Agent",
    stack: ["Python", "OpenCV", "mss"],
    blurb:
      "A modular Python agent that plays Terraria autonomously from on-screen pixels, pairing " +
      "real-time screen capture with OpenCV computer vision across separate vision, control, and " +
      "decision-making subsystems.",
    highlights: [
      "Behavior modules for navigation, combat, mining, building, and inventory management.",
      "Pathfinds to the Ocean Biome and defeats the Eye of Cthulhu using only simulated keyboard and mouse input, with no game-file or memory modification.",
    ],
    links: [{ label: "View on GitHub", href: profile.github }],
  },
  {
    id: "text-to-speech",
    icon: "volume",
    cover: picture("cover-sea", [880, 1600]),
    title: "Text-to-Speech Web App",
    stack: ["HTML", "CSS", "JavaScript"],
    blurb:
      "A responsive web app (co-developed on a six-person team) that reads user-entered text " +
      "aloud through the browser's Web Speech API.",
    highlights: [
      "Selectable language (English / Spanish) and accent (US / UK).",
      "Play, clear, and text-export controls.",
    ],
    links: [{ label: "View on GitHub", href: profile.github }],
  },
];

export const experience: Role[] = [
  {
    title: "Co-Founder & Web Developer",
    org: "Moderni Tech (Web Design Studio)",
    location: "Remote",
    period: "June 2026 – Present",
    points: [
      "Co-founded a web design studio building responsive, custom websites for small businesses, owning the full process from client conversation through design, build, and launch.",
      "Launched a custom, responsive marketing site for a temperature-controlled freight carrier (billingtrucking.com).",
      "Currently building an online storefront for a jewelry retailer, the studio's first paying client.",
    ],
  },
  {
    title: "Operations Assistant / IT Support",
    org: "Billing Trucking Inc.",
    location: "Turlock, CA",
    period: "May 2023 – Present",
    points: [
      "Keep daily operations on track, coordinating scheduling with drivers, dispatchers, brokers, and clients.",
      "Troubleshoot technical problems for drivers and staff and investigate root causes when initial reports do not add up.",
      "Manage invoices, bills of lading, maintenance records, and DOT and tax files.",
      "Support bookkeeping and expense tracking to keep financial records organized.",
    ],
  },
  {
    title: "Medical Screener / Receptionist",
    org: "Turlock Nursing Rehab Center",
    location: "Turlock, CA",
    period: "Nov 2021 – Apr 2022",
    points: [
      "Greeted, screened and checked in more than 10,000 visitors and staff at the front desk of a busy care facility.",
      "Answered and routed calls, and tracked supply levels so nursing staff never ran short.",
    ],
  },
];

export const skills = {
  languages: ["Python", "SQL", "Java", "JavaScript", "TypeScript", "PHP", "C++", "HTML/CSS"],
  frameworks: ["React", "Node.js"],
  tools: ["AWS", "Docker", "Linux", "VirtualBox", "Git", "Wireshark"],
  concepts: ["Relational DB design", "Networking", "Server management", "Security", "Emergency medical care"],
};

// Skill tree — each branch is a mini tech-tree. `level` 1-3 drives the pips;
// edit freely to tune your proficiencies.
export const skillTree: SkillBranch[] = [
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    monogram: "SEC",
    tagline: "Defense & analysis",
    skills: [
      { name: "Network Security", level: 2, icon: "shield" },
      { name: "Packet Analysis · Wireshark", level: 2, icon: "search" },
      { name: "SQL-Injection Defense", level: 2, icon: "shield-check" },
      { name: "AWS Security", level: 1, note: "in progress", icon: "lock" },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    monogram: "FE",
    tagline: "UI & web",
    skills: [
      { name: "HTML / CSS", level: 3, icon: "code" },
      { name: "JavaScript", level: 2, icon: "js" },
      { name: "TypeScript", level: 2, icon: "ts" },
      { name: "React", level: 2, icon: "atom" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    monogram: "BE",
    tagline: "APIs & data",
    skills: [
      { name: "Python", level: 3, icon: "python" },
      { name: "SQL / MariaDB", level: 2, icon: "database" },
      { name: "PHP", level: 2, icon: "fileCode" },
      { name: "Node.js", level: 2, icon: "hexagon" },
      { name: "Java / C++", level: 2, icon: "coffee" },
    ],
  },
  {
    id: "fullstack",
    name: "Fullstack",
    monogram: "FS",
    tagline: "End-to-end",
    skills: [
      { name: "Web APIs", level: 2, icon: "plug" },
      { name: "Responsive Web Apps", level: 2, icon: "devices" },
      { name: "DB-Backed Apps", level: 2, icon: "layers" },
      { name: "Ship to Deploy", level: 2, icon: "rocket" },
    ],
  },
  {
    id: "server",
    name: "Server",
    monogram: "SRV",
    tagline: "Infra & systems",
    skills: [
      { name: "Linux", level: 2, icon: "terminal" },
      { name: "Docker", level: 2, icon: "containers" },
      { name: "VirtualBox", level: 2, icon: "cube" },
      { name: "Server Management", level: 2, icon: "server" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud",
    monogram: "CLD",
    tagline: "AWS & containers",
    skills: [
      { name: "AWS (EC2 / Core)", level: 2, icon: "cloud" },
      { name: "Containerized Deploys", level: 2, icon: "box" },
      { name: "Cloud Security", level: 1, note: "in progress", icon: "key" },
    ],
  },
  {
    id: "it",
    name: "IT Support",
    monogram: "IT",
    tagline: "Support & networks",
    skills: [
      { name: "IT Support", level: 3, icon: "headset" },
      { name: "Hardware / Software", level: 3, icon: "cpu" },
      { name: "Networking", level: 2, icon: "network" },
      { name: "Troubleshooting", level: 3, icon: "wrench" },
      { name: "Google IT Support", level: 3, icon: "award" },
    ],
  },
  {
    id: "ems",
    name: "Emergency Care",
    monogram: "EMS",
    tagline: "EMT training",
    skills: [
      { name: "Patient Assessment", level: 2, icon: "stethoscope" },
      { name: "Triage", level: 2, icon: "clipboard" },
      { name: "Vital Signs", level: 2, icon: "heartPulse" },
      { name: "CPR (AHA)", level: 3, icon: "activity" },
    ],
  },
];

export const certifications = [
  { name: "Google IT Support Professional Certificate", status: "Certified" },
  { name: "National Registry EMT (NREMT)", status: "Certified" },
  { name: "CPR, American Heart Association", status: "Certified" },
];

// Shown in About, so the site covers more than tech.
export const beyondTech = {
  languages: "English and Punjabi (fluent), Hindi, Spanish (conversational)",
  interests: "Reading, weightlifting, basketball, playing music and self-education",
};

export const education = {
  school: "California State University, Stanislaus",
  degree: "B.S. Computer Science, Concentration in Cybersecurity",
  location: "Turlock, CA",
  graduation: "May 2026",
  coursework: [
    "Database Management Systems",
    "Data Structures and Algorithms",
    "Theory of Algorithms",
    "Artificial Intelligence",
    "Software Engineering",
    "Operating Systems",
  ],
};
