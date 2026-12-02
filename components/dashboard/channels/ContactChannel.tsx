import { media, profile } from "@/lib/data";
import Icon, { IconName } from "@/components/ui/Icon";

const withoutProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

const rows: { label: string; value: string; href: string; icon: IconName }[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
  { label: "GitHub", value: withoutProtocol(profile.github), href: profile.github, icon: "github" },
  { label: "LinkedIn", value: withoutProtocol(profile.linkedin), href: profile.linkedin, icon: "linkedin" },
  { label: "Resume", value: "Download PDF", href: profile.resume, icon: "download" },
];

export default function ContactChannel() {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] items-stretch gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:gap-7">
      <div className="on-floor">
        <img
          src={media.contact.src}
          srcSet={media.contact.srcSet}
          sizes="(min-width: 768px) 440px, 100vw"
          alt={`${profile.gamertag} smiling at graduation, holding a diploma cover`}
          width={720}
          height={960}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] h-full w-full rounded-panel border-[3px] border-white object-cover object-[50%_20%] shadow-panel md:aspect-[6/7]"
        />
      </div>
      <ul className="flex flex-col justify-center gap-3">
        {rows.map((row) => {
          const external = row.href.startsWith("http");
          return (
            <li key={row.label}>
              <a
                href={row.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={`${row.label}: ${row.value}${external ? " (opens in a new tab)" : ""}`}
                className="panel group flex items-center gap-4 p-4 transition duration-200 hover:translate-x-1.5 hover:shadow-lift"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-control bg-steel-200 text-steel-700 transition-colors group-hover:bg-xbox-green group-hover:text-steel-900">
                  <Icon name={row.icon} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-semibold leading-tight text-steel-900">
                    {row.label}
                  </span>
                  <span className="block truncate text-steel-600">{row.value}</span>
                </span>
                <Icon name="chevronRight" className="h-5 w-5 shrink-0 text-steel-500" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
