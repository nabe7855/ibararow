import { club } from "./club";

export const grades = [1, 2, 3, 4] as const;
export type Grade = (typeof grades)[number];

type Member = {
  slug: string;
  name: string;
  role: string;
  faculty: string;
  photo?: string;
  staff?: boolean;
  interview?: readonly { question: string; answer: string }[];
};

export const rosterSource = {
  label: "2025–2026シーズン",
  url: club.history,
};

export const roster: Record<Grade, readonly Member[]> = {
  1: [],
  2: [
    { slug: "shimada", name: "島田駿人", role: "漕手", faculty: "教育学部" },
  ],
  3: [
    { slug: "yoshikawa", name: "吉川笑里", role: "漕手", faculty: "農学部" },
    { slug: "hara", name: "原詩波", role: "マネージャー・主務", faculty: "農学部", staff: true },
  ],
  4: [
    { slug: "watanabe", name: "渡邊日菜", role: "漕手・主将", faculty: "教育学部" },
    { slug: "koma", name: "駒真花", role: "漕手", faculty: "理学部" },
  ],
};

export const members = grades.flatMap(grade =>
  roster[grade].map(member => ({ ...member, grade })),
);
