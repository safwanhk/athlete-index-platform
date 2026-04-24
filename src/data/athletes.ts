export type Athlete = {
  id: string;
  name: string;
  position: string;
  positionCode?: "QB" | "RB" | "WR" | "LB" | "DB" | "OL" | "DL";
  keyStat: string;
  height: string;
  weight: string;
  school: string;
  graduationYear: number;
  image: string;
  videos: { title: string; url: string }[];
};

export const athletes: Athlete[] = [
  {
    id: "1",
    name: "Marcus Webb",
    position: "Wide Receiver",
    positionCode: "WR",
    keyStat: "4.49 40-yard dash",
    height: "6'2\"",
    weight: "195 lbs",
    school: "University of Texas",
    graduationYear: 2025,
    image: "https://placehold.co/400x500/e2e8f0/94a3b8?text=MW",
    videos: [
      { title: "Highlight Reel", url: "https://www.youtube.com/embed/5qap5aO4i9A" },
      { title: "Game Film vs Central High", url: "https://www.youtube.com/embed/8F9jXYOH2c0" },
      { title: "Training Session", url: "https://www.youtube.com/embed/3z4Gz3XnG7Y" },
      { title: "Position Drills", url: "https://www.youtube.com/embed/8F9jXYOH2c0" },
    ],
  },
  {
    id: "2",
    name: "Jordan Hayes",
    position: "Quarterback",
    positionCode: "QB",
    keyStat: "67% completion rate",
    height: "6'4\"",
    weight: "225 lbs",
    school: "Ohio State University",
    graduationYear: 2025,
    image: "https://placehold.co/400x500/e2e8f0/94a3b8?text=JH",
    videos: [
      { title: "Highlight Reel", url: "https://www.youtube.com/embed/5qap5aO4i9A" },
      { title: "Game Film vs Top Team", url: "https://www.youtube.com/embed/8F9jXYOH2c0" },
      { title: "Training Session", url: "https://www.youtube.com/embed/3z4Gz3XnG7Y" },
    ],
  },
  {
    id: "3",
    name: "Darius Cole",
    position: "Cornerback",
    positionCode: "DB",
    keyStat: "Vertical: 36\"",
    height: "5'11\"",
    weight: "185 lbs",
    school: "Alabama",
    graduationYear: 2026,
    image: "https://placehold.co/400x500/e2e8f0/94a3b8?text=DC",
    videos: [
      { title: "Highlight Reel", url: "https://www.youtube.com/embed/5qap5aO4i9A" },
      { title: "Game Film vs Top Team", url: "https://www.youtube.com/embed/8F9jXYOH2c0" },
      { title: "Training Session", url: "https://www.youtube.com/embed/3z4Gz3XnG7Y" },
      { title: "Position Drills", url: "https://www.youtube.com/embed/8F9jXYOH2c0" },
    ],
  },
  {
    id: "4",
    name: "Tyler Reeves",
    position: "Running Back",
    positionCode: "RB",
    keyStat: "Bench: 225 x 18",
    height: "5'10\"",
    weight: "215 lbs",
    school: "USC",
    graduationYear: 2025,
    image: "https://placehold.co/400x500/e2e8f0/94a3b8?text=TR",
    videos: [
      { title: "Highlight Reel", url: "https://www.youtube.com/embed/5qap5aO4i9A" },
      { title: "Game Film vs Top Team", url: "https://www.youtube.com/embed/8F9jXYOH2c0" },
      { title: "Position Drills", url: "https://www.youtube.com/embed/3z4Gz3XnG7Y" },
    ],
  },
  {
    id: "5",
    name: "Isaiah Grant",
    position: "Linebacker",
    positionCode: "LB",
    keyStat: "4.62 shuttle",
    height: "6'3\"",
    weight: "240 lbs",
    school: "Georgia",
    graduationYear: 2026,
    image: "https://placehold.co/400x500/e2e8f0/94a3b8?text=IG",
    videos: [
      { title: "Highlight Reel", url: "https://www.youtube.com/embed/5qap5aO4i9A" },
      { title: "Game Film vs Top Team", url: "https://www.youtube.com/embed/8F9jXYOH2c0" },
      { title: "Training Session", url: "https://www.youtube.com/embed/3z4Gz3XnG7Y" },
      { title: "Position Drills", url: "https://www.youtube.com/embed/8F9jXYOH2c0" },
    ],
  },
];

export const positions = [...new Set(athletes.map((a) => a.position))];
