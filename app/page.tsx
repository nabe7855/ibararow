import Link from "next/link";
import Image from "next/image";
import { ClubShell } from "./club-shell";
import { club } from "../lib/club";
import { readPosts } from "../lib/posts";
import StoryMotion from "./story-motion";
import HeroCopy from "./hero-copy";
import HeroTopics from "./hero-topics";
import topicStyles from "./hero-topics.module.css";

export const revalidate = 60;

export default async function Home() {
  const posts = await readPosts(3);
  return <ClubShell><main id="content" className="snap-story club-story" tabIndex={-1}>
    <section className="club-hero cinematic-hero" aria-labelledby="hero-title">
      <Image className="film-photo" src="/images/hero.jpg" fill preload sizes="100vw" alt="" />
      <div className={`container film-content ${topicStyles.heroContent}`}>
        <HeroCopy audience="alumni" />
        <div className="actions film-actions"><Link className="action primary" href="/blog">活動ブログ</Link><a className="action secondary" href="#alumni">OB・OGの皆さまへ</a></div>
        <HeroTopics posts={posts.map(({ slug, title, published_at }) => ({ slug, title, published_at }))} />
      </div>
      <small className="photo-note">生成イメージ</small>
    </section>
    <section className="club-section container" id="about"><div className="columns"><div data-story-reveal=""><p className="eyebrow">ABOUT THE CLUB</p><h2>霞ヶ浦に始まり、<br />いまは那珂川へ。</h2><p>1966年に茨城大学農学部で創部し、霞ヶ浦で活動を始めました。現在は水戸の那珂川を拠点に、日本一を目標に練習に取り組んでいます。</p><div className="actions"><Link className="action dark" href="/members">部員紹介を見る</Link><a className="text-link" href={club.history}>部の沿革</a></div></div><figure className="club-photo" data-story-reveal="image"><Image src="/images/team.jpg" width={1536} height={340} sizes="(max-width: 760px) 100vw, 50vw" alt="複数人で艇を担ぐ生成イメージ" /><figcaption>生成イメージ</figcaption></figure></div></section>
    <section className="news club-section"><div className="container" data-story-reveal=""><p className="eyebrow">NEWS &amp; BLOG</p><h2>活動ブログ</h2>
    {posts.length > 0 ? <ul className="post-list">{posts.map(post => <li key={post.slug}><Link href={`/blog/${post.slug}`}><time dateTime={post.published_at}>{post.published_at.slice(0,10)}</time><strong>{post.title}</strong></Link></li>)}</ul> : <p>記事は公開準備中です。</p>}
    <div className="actions"><Link className="action primary" href="/blog">記事一覧</Link><a className="action secondary" href={club.races}>大会アーカイブ</a></div></div></section>
    <section className="club-section container" id="alumni"><div className="columns alumni" data-story-reveal=""><div><p className="eyebrow">ALUMNI</p><h2>OB・OGの皆さまへ</h2><p>現役部員の活動はブログでお届けします。近況のご連絡、艇庫の訪問、活動へのご支援については、部の窓口までご連絡ください。</p></div><div className="actions"><a className="action dark" href={club.email}>部にメールで連絡</a><a className="text-link" href={club.instagram}>公式Instagram</a></div></div></section>
    <section className="recruit-card"><div className="container" data-story-reveal=""><p className="eyebrow">FOR NEW STUDENTS</p><h2>新入生の皆さんへ</h2><Link className="action primary" href="/recruit">新歓サイトへ</Link></div></section>
  <StoryMotion />
  </main></ClubShell>;
}
