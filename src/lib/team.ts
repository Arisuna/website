export type TeamMember = {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly robloxUserId: string;
};

export const TEAM: readonly TeamMember[] = [
  { id: "suna", name: "Suna", role: "Programmer", robloxUserId: "2373175020" },
  { id: "ariex", name: "Ariex", role: "Artist", robloxUserId: "606851308" },
];

export const robloxProfileUrl = (member: TeamMember): string =>
  `https://www.roblox.com/users/${member.robloxUserId}/profile`;
