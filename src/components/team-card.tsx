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
      className="group flex flex-col items-center gap-5 rounded-2xl border border-border bg-surface-lowest px-6 py-8 text-center transition-colors duration-200 hover:border-surface-bright hover:bg-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70"
      href={robloxProfileUrl(member)}
      rel="noreferrer"
      target="_blank"
    >
      <div className="flex h-56 w-56 items-center justify-center overflow-hidden rounded-xl bg-surface-low">
        {avatar === null ? null : (
          <img alt={`${member.name}'s Roblox avatar`} className="h-full w-full object-contain" height={224} src={avatar} width={224} />
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">{member.name}</h2>
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{member.role}</p>
      </div>
      <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">Roblox profile →</span>
    </a>
  );
}
