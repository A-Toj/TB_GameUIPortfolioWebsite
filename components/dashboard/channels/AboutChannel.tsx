import { beyondTech, certifications, education, media, profile } from "@/lib/data";

export default function AboutChannel() {
  return (
    <div className="on-floor">
      <div className="panel grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <img
          src={media.about.src}
          srcSet={media.about.srcSet}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={`${profile.gamertag} seen from behind, looking out at the ocean at sunset`}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] h-full w-full object-cover object-[22%_50%] lg:aspect-auto"
        />
        <div className="p-6 sm:p-8">
          <h2 className="font-display text-[34px] font-semibold leading-tight text-steel-900">{profile.gamertag}</h2>
          <p className="mt-1 text-steel-600">{profile.location}</p>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-steel-700">{profile.bio}</p>

          <h3 className="mt-7 font-display text-xl font-semibold text-steel-900">Education</h3>
          <p className="mt-1 font-medium text-steel-800">{education.degree}</p>
          <p className="text-steel-700">{education.school}</p>
          <p className="text-steel-600">
            {education.location}, {education.graduation}
          </p>
          <p className="mt-1 text-steel-600">Coursework: {education.coursework.join(", ")}</p>

          <h3 className="mt-7 font-display text-xl font-semibold text-steel-900">Certifications</h3>
          <ul className="mt-2 space-y-2">
            {certifications.map((c) => (
              <li key={c.name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <span className="text-steel-800">{c.name}</span>
                <span
                  className={`rounded-control px-2.5 py-0.5 text-sm font-medium ${
                    c.status === "Certified" ? "bg-xbox-deep text-white" : "bg-steel-200 text-steel-700"
                  }`}
                >
                  {c.status}
                </span>
              </li>
            ))}
          </ul>

          <h3 className="mt-7 font-display text-xl font-semibold text-steel-900">Outside of tech</h3>
          <dl className="mt-2 grid gap-x-4 gap-y-1 text-steel-700 sm:grid-cols-[auto_1fr]">
            <dt className="font-medium text-steel-800">Languages</dt>
            <dd>{beyondTech.languages}</dd>
            <dt className="font-medium text-steel-800">Interests</dt>
            <dd>{beyondTech.interests}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}
