"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";

const icons: Record<"oars" | "crew" | "blog" | "alumni" | "faq" | "calendar", ReactNode> = {
  oars: <>
    <path d="m6 6 16 16M22 6 6 22" />
    <path d="M2.5 2.5 7 4l.5 3.5L4 7 2.5 2.5Zm23 0L21 4l-.5 3.5L24 7l1.5-4.5Z" fill="currentColor" />
  </>,
  crew: <>
    <circle cx="10" cy="8" r="3" fill="currentColor" stroke="none" />
    <path d="M2.6 22v-2.3C2.6 16.5 6 14 10 14s7.4 2.5 7.4 5.7V22H2.6Z" fill="currentColor" stroke="none" />
    <circle cx="20" cy="8.5" r="2.65" fill="currentColor" stroke="none" />
    <path d="M18.6 14.2c4.2-.5 7.2 1.9 7.2 5.1V22h-6.2v-2.3c0-2.1-.8-3.9-2.2-5.3l1.2-.2Z" fill="currentColor" stroke="none" />
  </>,
  blog: <>
    <rect x="5.5" y="3.4" width="17" height="21" rx="2" />
    <path d="M10 9.2h8m-8 5h8m-8 5h5" />
  </>,
  alumni: <>
    <path d="m2 10.4 12-5.3 12 5.3-12 5.4-12-5.4ZM7.5 13v6.2c4.2 3 8.8 3 13 0V13M25.5 11v8" />
    <circle cx="25.5" cy="21.2" r="1" fill="currentColor" stroke="none" />
  </>,
  faq: <>
    <path d="M24.4 13.1c0 5.3-4.7 9.4-10.4 9.4-1.5 0-2.8-.2-4-.7l-5.5 2 1.6-4C4.5 18.1 3.6 15.9 3.6 13.1 3.6 8 8.3 4 14 4s10.4 4 10.4 9.1Z" />
    <path d="M11.4 10.6c.2-1.4 1.4-2.2 2.7-2.2 1.4 0 2.5.8 2.5 2.1 0 1.8-2.6 2-2.6 3.8m0 3h0" />
  </>,
  calendar: <>
    <rect x="4.5" y="5.5" width="19" height="18" rx="2" />
    <path d="M9 3.5v4m10-4v4M4.5 11h19M9 15h2m3 0h2m3 0h.01M9 19h2m3 0h2" />
  </>,
};

function NavLabel({ icon, children }: { icon: keyof typeof icons; children: ReactNode }) {
  return <>
    <svg className="mobile-nav-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {icons[icon]}
    </svg>
    <span>{children}</span>
  </>;
}

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

export default function MobileNav({ recruit = false }: { recruit?: boolean }) {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const isHome = pathname === "/";

  return (
    <nav className="mobile-nav" aria-label="画面下のナビゲーション">
      {recruit ? (
        <>
          <a href="#team" aria-current={hash === "#team" ? "location" : undefined}><NavLabel icon="crew">チーム</NavLabel></a>
          <a href="#faq" aria-current={hash === "#faq" ? "location" : undefined}><NavLabel icon="faq">よくある質問</NavLabel></a>
          <a className="mobile-nav-action" href="#trial" aria-current={hash === "#trial" ? "location" : undefined}><NavLabel icon="oars">体験入部</NavLabel></a>
          <a className="mobile-nav-schedule" href="#schedule" aria-current={hash === "#schedule" ? "location" : undefined}><NavLabel icon="calendar">新歓スケジュール</NavLabel></a>
        </>
      ) : (
        <>
          <a href={isHome ? "#about" : "/#about"} aria-current={isHome && hash === "#about" ? "location" : undefined}><NavLabel icon="oars">部について</NavLabel></a>
          <Link href="/members" aria-current={pathname === "/members" ? "page" : pathname.startsWith("/members/") ? "location" : undefined}><NavLabel icon="crew">部員紹介</NavLabel></Link>
          <Link href="/blog" aria-current={pathname === "/blog" ? "page" : pathname.startsWith("/blog/") ? "location" : undefined}><NavLabel icon="blog">ブログ</NavLabel></Link>
          <a href={isHome ? "#alumni" : "/#alumni"} aria-current={isHome && hash === "#alumni" ? "location" : undefined}><NavLabel icon="alumni">OB・OG</NavLabel></a>
        </>
      )}
    </nav>
  );
}
