import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClubShell } from "../../club-shell";
import { members, rosterSource } from "../../../lib/members";
import "../members.css";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
};

export function generateStaticParams() {
  return members.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = members.find(entry => entry.slug === slug);
  if (!member) notFound();
  return { title: `${member.name}のインタビュー` };
}

export default async function InterviewPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const member = members.find(entry => entry.slug === slug);
  if (!member) notFound();

  const fromStaff = (await searchParams).from === "staff" && member.staff;
  return (
    <ClubShell memberSection>
      <main id="content" className="members-page" tabIndex={-1}>
        <article>
          <header className="members-hero interview-hero">
            <div className="container">
              <p className="eyebrow">MEMBER INTERVIEW</p>
              <h1>{member.name}</h1>
              <p className="interview-meta">{member.grade}年生 <span aria-hidden="true">/</span> {member.role} <span aria-hidden="true">/</span> {member.faculty}</p>
            </div>
          </header>
          <div className="container members-content interview-content">
            <h2>インタビュー</h2>
            {member.interview?.length ? (
              <dl className="interview-answers">
                {member.interview.map(({ question, answer }) => (
                  <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
                ))}
              </dl>
            ) : (
              <p className="interview-pending">インタビューは掲載準備中です。</p>
            )}
            <p className="members-source">学年と役割は{rosterSource.label}の公式サイト掲載時点の情報です。</p>
            <Link className="text-link" href={`/members?grade=${fromStaff ? "staff" : member.grade}#roster`}>
              {fromStaff ? "スタッフ" : `${member.grade}年生`}の一覧へ戻る
            </Link>
          </div>
        </article>
      </main>
    </ClubShell>
  );
}
