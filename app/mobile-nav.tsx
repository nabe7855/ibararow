import Link from "next/link";

export default function MobileNav({ recruit = false, memberSection = false }: { recruit?: boolean; memberSection?: boolean }) {
  return (
    <nav className="mobile-nav" aria-label="画面下のナビゲーション">
      {recruit ? (
        <>
          <a href="#team">チーム</a>
          <a href="#faq">よくある質問</a>
          <a className="mobile-nav-action" href="#trial">体験入部</a>
        </>
      ) : (
        <>
          <Link href="/#about">部について</Link>
          <Link href="/members" aria-current={memberSection ? "location" : undefined}>部員紹介</Link>
          <Link href="/blog">ブログ</Link>
          <Link href="/#alumni">OB・OG</Link>
        </>
      )}
    </nav>
  );
}
