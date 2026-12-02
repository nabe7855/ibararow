import type { Metadata } from "next";
import Link from "next/link";
import { ClubHeader, ClubFooter } from "../club-shell";
import { readPosts } from "../../lib/posts";

export const metadata: Metadata = { title: "活動ブログ" };
export const revalidate = 60;

export default async function Blog() {
  const posts = await readPosts();
  return <><ClubHeader /><main id="content" className="container blog-page" tabIndex={-1}>
    <p className="eyebrow">NEWS &amp; BLOG</p><h1>活動ブログ</h1>
    <p>練習の様子や大会の報告、部からのお知らせを掲載します。</p>
    {posts.length ? <ul className="post-list">{posts.map(post => <li key={post.slug}><Link href={`/blog/${post.slug}`}><time dateTime={post.published_at}>{post.published_at.slice(0,10)}</time><strong>{post.title}</strong><span>{post.excerpt}</span></Link></li>)}</ul> : <p className="empty">記事は公開準備中です。</p>}
  </main><ClubFooter /></>;
}
