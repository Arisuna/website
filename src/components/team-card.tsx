import { useEffect, useState } from "react";

import type { TeamMember } from "@/lib/team";
import { robloxProfileUrl } from "@/lib/team";

type TeamCardProps = {
  readonly member: TeamMember;
};

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : null;
}

// Avatar render URLs expire, so they are fetched at runtime through the same-origin
// /roblox-avatar proxy (Vite in dev, nginx in production).
async function fetchAvatarUrl(userId: string): Promise<string | null> {
  const res = await fetch(`/roblox-avatar/v1/users/avatar?userIds=${userId}&size=420x420&format=Png&isCircular=false`);
  if (!res.ok) return null;
  const data = asRecord(await res.json())?.data;
  const row = Array.isArray(data) ? asRecord(data[0]) : null;
  return typeof row?.imageUrl === "string" ? row.imageUrl : null;
}

export function TeamCard({ member }: TeamCardProps) {
  const [avatar, setAvatar] = useState<string | null>(null);

  useEffect(() => {
    void fetchAvatarUrl(member.robloxUserId)
      .then(setAvatar)
      .catch(() => undefined);
  }, [member.robloxUserId]);

  return (
    <a
      className="group flex flex-col items-center gap-6 rounded-3xl border border-border bg-surface-lowest p-8 text-center transition-[transform,border-color] duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 md:p-12"
      href={robloxProfileUrl(member)}
      rel="noreferrer"
      target="_blank"
    >
      <div className="flex h-64 w-64 items-center justify-center md:h-72 md:w-72">
        {avatar === null ? null : (
          <img
            alt={`${member.name}'s Roblox avatar`}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-2"
            height={288}
            src={avatar}
            width={288}
          />
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="text-4xl font-bold tracking-[-0.03em] text-foreground md:text-5xl">{member.name}</h2>
        <p className="text-lg text-muted-foreground">{member.role}</p>
      </div>
      <span className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">Roblox profile →</span>
    </a>
  );
}
