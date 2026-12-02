import { experience } from "@/lib/data";
import { Role } from "@/lib/types";
import { Bullets } from "../parts";

function RoleCard({ role, lead }: { role: Role; lead?: boolean }) {
  return (
    <article className={`panel ${lead ? "p-6 sm:p-9" : "p-6"}`}>
      <p className="font-medium text-xbox-deep">{role.period}</p>
      <h2
        className={`mt-1 font-display font-semibold leading-tight text-steel-900 ${
          lead ? "text-[34px]" : "text-[24px]"
        }`}
      >
        {role.title}
      </h2>
      <p className="mt-1 text-base text-steel-700">
        {role.org}, {role.location}
      </p>
      <Bullets items={role.points} className={lead ? "mt-5" : "mt-4"} />
    </article>
  );
}

export default function ExperienceChannel() {
  const [current, ...earlier] = experience;
  return (
    // The current role stands in front; the others stack beside it.
    <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-7">
      <div className="on-floor">
        <RoleCard role={current} lead />
      </div>
      <ol className="grid gap-4">
        {earlier.map((role) => (
          <li key={role.org}>
            <RoleCard role={role} />
          </li>
        ))}
      </ol>
    </div>
  );
}
