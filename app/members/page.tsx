import type { Metadata } from "next";
import { ClubHeader, ClubFooter } from "../club-shell";
import { rosterSource } from "../../lib/members";
import MemberRoster from "./roster";
import "./members.css";

export const metadata: Metadata = {
  title: "部員紹介",
  description: "茨城大学漕艇部の1〜4年生を学年ごとに紹介します。",
};

export default function MembersPage() {
  return (
    <>
      <ClubHeader />
      <main id="content" className="members-page" tabIndex={-1}>
        <header className="members-hero">
          <div className="container">
            <p className="eyebrow">IBARAKI UNIVERSITY ROWING CLUB</p>
            <h1>部員紹介</h1>
          </div>
        </header>
        <div className="container members-content">
          <MemberRoster />
          <p className="members-source">
            学年と役割は{rosterSource.label}の公式サイト掲載時点の情報です。
            <a href={rosterSource.url}>掲載情報の出典</a>
          </p>
        </div>
      </main>
      <ClubFooter />
    </>
  );
}
