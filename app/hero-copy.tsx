const heroCopy = {
  alumni: {
    headline: ["大学日本一への挑戦"],
    paragraphs: [
      "誰も見ていない朝も、報われない日々も。",
      "すべては、歴史を変えるその瞬間のために。",
      "共に、前例を超えていく。",
    ],
  },
  recruit: {
    headline: ["君はまだ、", "自分の全力を知らない。"],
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
      <h1 id="hero-title" className="film-headline">
        {headline.map((line) => (
          <span className="film-line" key={line}><span>{line}</span></span>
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
