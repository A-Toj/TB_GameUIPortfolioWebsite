import { media, profile } from "@/lib/data";

export default function GamertagBar() {
  return (
    <div className="panel flex items-center gap-3 py-1.5 pl-1.5 pr-4">
      <img
        src={media.avatar.src}
        srcSet={media.avatar.srcSet}
        sizes="40px"
        alt=""
        width={40}
        height={40}
        decoding="async"
        className="h-10 w-10 rounded-control object-cover"
      />
      <div className="leading-tight">
        <p className="font-display text-base font-semibold text-steel-900">{profile.gamertag}</p>
        <p className="flex items-center gap-2 text-[13px] text-steel-600">
          <span className="font-medium text-xbox-deep">{profile.status}</span>
          <span className="flex items-center gap-1">
            <span
              aria-hidden
              className="grid h-4 w-4 place-items-center rounded-full bg-steel-600 text-[10px] font-semibold text-white"
            >
              G
            </span>
            <span className="sr-only">Gamerscore</span>
            {profile.gamerscore.toLocaleString("en-US")}
          </span>
          <span className="hidden sm:inline">{profile.location}</span>
        </p>
      </div>
    </div>
  );
}
