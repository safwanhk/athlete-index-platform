import { athletes } from "@/data/athletes";

type VideoItem = {
  title: string;
  url: string;
};

export type AthleteProfile = {
  id: string;
  name: string;
  position: string;
  gradYear: string;
  tagline: string;
  mainVideo: VideoItem;
  videos: VideoItem[];
  stats: {
    height: string;
    weight: string;
    forty: string;
    gpa?: string;
  };
  contactEmail: string;
};

const profileOverrides: Record<
  string,
  {
    tagline: string;
    forty: string;
    gpa?: string;
    contactEmail: string;
  }
> = {
  "1": {
    tagline: "Explosive WR with 4.49 speed",
    forty: "4.49s",
    gpa: "3.6",
    contactEmail: "marcus.webb@example.com",
  },
  "2": {
    tagline: "Accurate QB with 67% completion rate",
    forty: "4.75s",
    gpa: "3.8",
    contactEmail: "jordan.hayes@example.com",
  },
  "3": {
    tagline: "Sticky DB with elite recovery speed",
    forty: "4.47s",
    gpa: "3.5",
    contactEmail: "darius.cole@example.com",
  },
  "4": {
    tagline: "Physical RB with elite contact balance",
    forty: "4.56s",
    gpa: "3.4",
    contactEmail: "tyler.reeves@example.com",
  },
  "5": {
    tagline: "High-motor LB with sideline range",
    forty: "4.62s",
    gpa: "3.7",
    contactEmail: "isaiah.grant@example.com",
  },
};

export function getAthleteProfileById(id: string): AthleteProfile | null {
  const athlete = athletes.find((a) => a.id === id);
  if (!athlete) return null;

  const overrides = profileOverrides[id] ?? {
    tagline: `Athletic ${athlete.position} with strong upside`,
    forty: "N/A",
    gpa: undefined,
    contactEmail: "coach@example.com",
  };

  const [featured, ...rest] = athlete.videos;
  const videoLibrary = rest.slice(0, 3);

  return {
    id: athlete.id,
    name: athlete.name,
    position: athlete.position,
    gradYear: String(athlete.graduationYear),
    tagline: overrides.tagline,
    mainVideo: featured ?? { title: "Highlight Reel", url: "https://www.youtube.com/embed/5qap5aO4i9A" },
    videos: videoLibrary,
    stats: {
      height: athlete.height,
      weight: athlete.weight,
      forty: overrides.forty,
      gpa: overrides.gpa,
    },
    contactEmail: overrides.contactEmail,
  };
}
