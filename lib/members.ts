import { club } from "./club";

export const grades = [1, 2, 3, 4] as const;
export type Grade = (typeof grades)[number];

type Member = {
  name: string;
  role: string;
  faculty: string;
};

export const rosterSource = {
  label: "2025–2026シーズン",
  url: club.history,
};

export const roster: Record<Grade, readonly Member[]> = {
  1: [],
  2: [
    { name: "島田駿人", role: "漕手", faculty: "教育学部" },
  ],
  3: [
    { name: "吉川笑里", role: "漕手", faculty: "農学部" },
    { name: "原詩波", role: "マネージャー・主務", faculty: "農学部" },
  ],
  4: [
    { name: "渡邊日菜", role: "漕手・主将", faculty: "教育学部" },
    { name: "駒真花", role: "漕手", faculty: "理学部" },
  ],
};
