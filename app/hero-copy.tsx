type FilmCopy = {
  headline: { text: string; lead?: string }[];
  paragraphs: string[];
};

const heroCopy: Record<"alumni" | "recruit", FilmCopy> = {
  alumni: {
    headline: [{ text: "大学日本一" }, { lead: "への", text: "挑戦" }],
    paragraphs: [
      "誰も見ていない朝も、報われない日々も。",
      "すべては、歴史を変えるその瞬間のために。",
      "共に、前例を超えていく。",
    ],
  },
  recruit: {
    headline: [{ text: "君はまだ、" }, { text: "自分の全力を" }, { text: "知らない。" }],
    paragraphs: [
      "自分には何ができるのか。",
      "どこまで強くなれるのか。",
      "日本一を目指すチームで、君の可能性を試してみないか。",
    ],
  },
};

export default function HeroCopy({ audience }: { audience: keyof typeof heroCopy }) {
  const { headline, paragraphs } = heroCopy[audience];

  return (
    <>
      <h1 id="hero-title" className="film-headline" aria-label={headline.map(({ lead, text }) => `${lead ?? ""}${text}`).join("")}>
        {headline.map(({ lead, text }) => (
          <span className="film-line" key={text}><span>{lead && <span className="film-line-lead">{lead}</span>}{text}</span></span>
        ))}
      </h1>
      <div className="film-questions">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <p className="film-signature">
        <span>茨城大学ボート部</span><span aria-hidden="true">|</span><span lang="en">IBARAKI ROWING CLUB</span>
      </p>
    </>
  );
}
