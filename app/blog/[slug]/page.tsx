import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClubFooter, ClubHeader } from "../../club-shell";
import { readPost } from "../../../lib/posts";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await readPost((await params).slug);
  if (!post) notFound();
  return { title: post.title, description: post.excerpt };
}

export default async function Article({ params }: Props) {
  const post = await readPost((await params).slug);
  if (!post) notFound();
  return <><ClubHeader /><main id="content" className="container blog-page" tabIndex={-1}><article>
    <Link className="text-link" href="/blog">活動ブログ一覧</Link>
    <header><time dateTime={post.published_at}>{post.published_at.slice(0,10)}</time><h1>{post.title}</h1><p>{post.excerpt}</p></header>
    <div className="article-body">{post.body}</div>
  </article></main><ClubFooter /></>;
}
