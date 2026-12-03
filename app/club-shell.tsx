import Link from "next/link";
import type { ReactNode } from "react";
import { club } from "../lib/club";
import MobileNav from "./mobile-nav";

export function ClubHeader() {
  return <><a className="skip-link" href="#content">本文へ移動</a><header className="club-header">
    <Link href="/" className="wordmark"><span aria-hidden="true">///</span><span>茨城大学漕艇部<small>IBARAKI UNIVERSITY ROWING CLUB</small></span></Link>
    <nav aria-label="メインナビゲーション"><Link href="/#about">部について</Link><Link href="/members">部員紹介</Link><Link href="/blog">ブログ</Link><Link href="/#alumni">OB・OG</Link><Link href="/recruit" className="nav-recruit">新歓</Link></nav>
    <Link href="/recruit" className="mobile-header-action">新歓サイト</Link>
  </header></>;
}
export function ClubShell({ children, mobileControl, memberSection = false }: {
  children: ReactNode;
  mobileControl?: ReactNode;
  memberSection?: boolean;
}) {
  return (
    <div className="site-frame">
      <ClubHeader />
      <div className="site-scrollport">
        {children}
        <footer className="club-footer"><div className="container"><strong>茨城大学漕艇部</strong><nav aria-label="SNSと連絡先"><a href={club.instagram}>Instagram</a><a href={club.x}>X</a><a href={club.email}>メール</a></nav></div></footer>
      </div>
      {mobileControl}
      <MobileNav memberSection={memberSection} />
    </div>
  );
}
