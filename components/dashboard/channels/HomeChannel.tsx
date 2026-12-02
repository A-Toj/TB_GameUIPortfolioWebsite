import { Fragment } from "react";
import { certifications, experience, media, profile, projects, skills, skillTree } from "@/lib/data";
import { ChannelId } from "@/lib/types";
import Icon from "@/components/ui/Icon";
import ContentTile from "../ContentTile";
import { Chip } from "../parts";

const firstSentence = (text: string) => text.split(". ")[0].replace(/\.$/, "") + ".";
const featured = projects[0];
const job = experience[0];

const stats = [
  { label: "projects", value: projects.length },
  { label: "skills", value: skillTree.reduce((n, branch) => n + branch.skills.length, 0) },
  { label: certifications.length === 1 ? "certification" : "certifications", value: certifications.length },
];

export default function HomeChannel({ go }: { go: (id: ChannelId) => void }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-stretch gap-5 md:grid-cols-2 min-[1180px]:grid-cols-[minmax(0,1fr)_minmax(0,2.05fr)_minmax(0,1fr)]">
      {/* Left section */}
      <div className="wing-left order-2 grid min-[1180px]:order-1">
        <ContentTile
          label="Featured project"
          title={featured.title}
          onClick={() => go("projects")}
          action="View projects"
          media={
            featured.image && (
              <img
                src={featured.image.src}
                srcSet={featured.image.srcSet}
                sizes="(min-width: 1180px) 290px, (min-width: 768px) 50vw, 100vw"
                alt={featured.image.alt}
                width={960}
                height={600}
                decoding="async"
                className="aspect-[16/10] w-full border-b border-steel-200 object-cover"
              />
            )
          }
        >
          <p>{featured.blurb}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {featured.stack.slice(0, 3).map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </ContentTile>
      </div>

      {/* Center piece: gamertag profile */}
      <section className="on-floor order-1 md:col-span-2 min-[1180px]:order-2 min-[1180px]:col-span-1">
        <div className="panel flex h-full flex-col justify-center p-6 sm:p-7">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 sm:grid-cols-[minmax(150px,200px)_1fr] sm:gap-7">
            <img
              src={media.profile.src}
              srcSet={media.profile.srcSet}
              sizes="(min-width: 640px) 200px, 160px"
              alt={`${profile.gamertag} in a graduation cap and gown`}
              width={480}
              height={640}
              // LCP image on the default channel: fetch at high priority.
              fetchPriority="high"
              decoding="async"
              className="mx-auto aspect-[3/4] w-40 rounded-control object-cover object-top shadow-panel sm:w-full"
            />
            <div className="text-center sm:text-left">
              <h1 className="font-display text-[42px] font-semibold leading-none tracking-tight text-steel-900 xl:text-[52px]">
                {profile.gamertag}
              </h1>
              {/* Items never split, and lines balance so no item ends up alone on a line */}
              <p className="mt-3 text-[17px] font-medium text-xbox-deep [text-wrap:balance]">
                {profile.tagline.split(" • ").map((part, i, all) => (
                  <Fragment key={part}>
                    <span className="whitespace-nowrap">
                      {part}
                      {i < all.length - 1 ? " •" : ""}
                    </span>{" "}
                  </Fragment>
                ))}
              </p>
              {/* The full bio lives in About; the center piece leads with its first sentence. */}
              <p className="mt-3 text-[15px] leading-relaxed text-steel-700 [text-wrap:pretty]">{firstSentence(profile.bio)}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
                <a href={profile.resume} className="btn-primary">
                  <Icon name="download" className="h-[18px] w-[18px]" />
                  Download resume
                </a>
                <button type="button" onClick={() => go("contact")} className="btn-plain">
                  Contact
                </button>
              </div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-3 divide-x divide-steel-300 border-t border-steel-300 pt-5 text-center">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1 px-2">
                <dt className="text-sm leading-tight text-steel-600">{s.label}</dt>
                <dd className="font-display text-[30px] font-semibold leading-none text-steel-900">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Right section */}
      <div className="wing-right order-3 grid gap-5 min-[1180px]:grid-rows-[1.2fr_1fr]">
        <ContentTile
          label="Now building"
          title={job.org.split(" (")[0]}
          onClick={() => go("experience")}
          action="See experience"
        >
          <p className="font-medium text-steel-900">{job.title}</p>
          <p className="mt-1">{job.points[1]}</p>
        </ContentTile>

        <ContentTile label="Loadout" title="Tech stack" onClick={() => go("skills")} action="Full skills">
          <div className="mt-1 flex flex-wrap gap-1.5">
            {[...skills.languages.slice(0, 3), ...skills.frameworks, ...skills.tools.slice(0, 3)].map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </ContentTile>
      </div>
    </div>
  );
}
