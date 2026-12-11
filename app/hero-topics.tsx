"use client";

import Link from "next/link";
import { useState } from "react";
import type { PostSummary } from "../lib/posts";
import styles from "./hero-topics.module.css";

type Topic = Pick<PostSummary, "slug" | "title" | "published_at">;

export default function HeroTopics({ posts }: { posts: Topic[] }) {
  const [index, setIndex] = useState(0);
  const post = posts[index] ?? posts[0];

  function move(direction: -1 | 1) {
    setIndex((current) => (current + direction + posts.length) % posts.length);
  }

  return (
    <section className={styles.topics} aria-labelledby="hero-topics-title">
      <h2 className={styles.label} id="hero-topics-title">{post ? "最新トピックス" : "お知らせ"}</h2>
      <div className={styles.entry} aria-live="polite" aria-atomic="true">
        <Link className={styles.link} key={post?.slug ?? "recruit"} href={post ? `/blog/${post.slug}` : "/recruit"}>
          {post && <time dateTime={post.published_at}>{post.published_at.slice(0, 10)}</time>}
          <span className={styles.title}>{post?.title ?? "新歓・体験入部"}</span>
          <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </div>
      {posts.length > 1 && (
        <div className={styles.controls}>
          <button type="button" aria-label="前のトピックス" onClick={() => move(-1)}>‹</button>
          <button type="button" aria-label="次のトピックス" onClick={() => move(1)}>›</button>
        </div>
      )}
    </section>
  );
}
