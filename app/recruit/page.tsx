import type { Metadata } from "next";
import Link from "next/link";
import { club } from "../../lib/club";
import StoryMotion from "../story-motion";
import OpeningTitle from "../opening-title";
import MobileNav from "../mobile-nav";
import "./recruit.css";

export const metadata: Metadata = {
  title: "新歓・体験入部",
  description: "未経験から、日本一へ。茨城大学漕艇部の新歓・体験入部案内。",
  openGraph: {
    title: "人生で一番熱い日は、まだ来ていない。",
    description: "茨城大学漕艇部の新歓・体験入部案内。",
    images: ["/images/social.jpg"],
  },
};

const recruitment: { schedule?: string; meetingPlace?: string; application?: string } = {};

export default function RecruitPage() {
  const { schedule, meetingPlace, application: configuredApplication } = recruitment;
  const application = configuredApplication?.startsWith("https://") ? configuredApplication : undefined;
  const trialStatus = schedule || meetingPlace || application
    ? [schedule || "日程確認中", meetingPlace || "集合場所確認中", application ? "" : "申込先確認中"].filter(Boolean).join(" / ")
    : "日程・集合場所・申込先は確認中です。";
  return <div className="recruit site-frame">

<a className="skip" href="#recruit-main">本文へ移動</a>
<header className="top">
  <a className="brand" href="#home"><span className="mark" aria-hidden="true">///</span><span>茨城大学ボート部<small>IBARAKI UNIVERSITY ROWING</small></span></a>
  <nav aria-label="サイト内ナビゲーション"><a href="#team">部の紹介</a><a href="#rowing">競技について</a><a href="#faq">よくある質問</a></nav>
  <Link className="button topButton" href="/">総合サイト</Link>
</header>
<div className="site-scrollport">
<main id="recruit-main" className="snap-story" tabIndex={-1}>
<section id="home" className="hero cinematic-hero" aria-labelledby="hero-title">
  <img className="heroImage" src="/images/hero.jpg" alt="" fetchPriority="high" />
  <OpeningTitle />
  <div className="heroInner film-content">
    <p className="tag" data-hero-line="label">茨城大学ボート部 新歓</p>
    <h1 id="hero-title"><span data-hero-line="title">人生で一番熱い日は、</span><span data-hero-line="second">まだ来ていない。</span></h1>
    <p className="heroCopy" data-hero-line="lead">まだ出会っていない仲間がいる。<br />まだ知らない自分がいる。<br />まだ見たことのない景色がある。</p>
    <p className="heroPromise" data-hero-line="lead">未経験から、日本一へ。<br />人生を変える4年間を、ここから。</p>
    <a className="button" data-hero-line="action" href="#trial">まずは体験してみる</a>
  </div>
  <span className="credit">生成イメージ・仮素材</span>
</section>
<section id="why" className="light block why">
  <div className="wrap split" data-story-reveal=""><div><p className="tag">01 / WHY</p><h2>何かに夢中になれる。<br />それだけで、人生は変わる。</h2></div>
  <p className="copy">大学4年間をどう過ごすか。<br />何気なく過ぎていく毎日も悪くない。<br />でも、心の底から喜び、悔しがり、<br />仲間と一つの夢を追いかける人生もある。</p></div>
</section>
<section id="challenge" className="block challenge">
  <div className="wrap split" data-story-reveal=""><div><p className="tag">02 / CHALLENGE</p><h2>才能なんて、<br />あとから証明しろ。</h2></div>
  <p className="copy">経験も、実績も、スタート地点も関係ない。<br />茨城大学ボート部は、強豪校に挑むチーム。<br />大学から始める競技で、日本一を目指す。<br />挑戦することに、遅すぎることはない。</p></div>
</section>
<section id="team" className="team" aria-labelledby="team-title">
  <figure className="teamPhoto" data-story-reveal="image"><img src="/images/team.jpg" alt="仲間と艇を運ぶ姿の生成イメージ" loading="lazy" /><figcaption className="credit">生成イメージ・仮素材</figcaption></figure>
  <div className="block"><div className="wrap split" data-story-reveal=""><div><p className="tag">03 / TEAM</p><h2 id="team-title">一人では、<br />辿り着けない場所へ。</h2></div><div className="copy"><p>同じ艇に乗り、呼吸を合わせる。<br />うまくいかない日も、手応えをつかんだ日も、<br />一緒に漕いだ仲間が覚えている。</p><Link className="text-link" href="/members">部員紹介を見る</Link></div></div></div>
</section>
<section id="growth" className="block light">
  <div className="wrap split" data-story-reveal=""><div><p className="tag">04 / GROWTH</p><h2>まだ、自分の全力を知らない。</h2></div>
  <div className="pending"><strong>部員インタビュー掲載予定</strong><p>入部したきっかけや、練習を重ねるなかで変わったことを、部員自身の言葉で紹介します。現在は掲載準備中です。</p></div></div>
</section>
<section id="life" className="block life">
  <div className="wrap split" data-story-reveal=""><div><p className="tag">05 / STUDENT LIFE</p><h2>一生忘れられない、<br />何気ない毎日。</h2></div>
  <div className="pending"><strong>部員の日常写真・エピソード掲載予定</strong><p>練習のあとのごはんや、休日の過ごし方。艇を降りたあとの部員たちの時間も、これから紹介します。</p></div></div>
</section>
<section id="rowing" className="block light">
  <div className="wrap" data-story-reveal=""><p className="tag">06 / ABOUT ROWING</p><h2>ゼロから、<br />頂点を目指せるスポーツ。</h2>
  <div className="facts">
    <article><h3>水の上で、息を合わせる</h3><p>オールで水を押し、艇を進めて速さを競います。複数人で乗る艇では、漕ぐタイミングをそろえることが大切です。</p></article>
    <article><h3>基本の一漕ぎから</h3><p>オールの扱い方や身体の動きなど、動作を一つずつ覚えるところから始まります。</p></article>
    <article><h3>艇の中と、陸の上</h3><p>選手が艇を進め、舵手のいる艇では舵手が進路やリズムを伝えます。マネージャーは運営や練習を支える役割です。募集枠は確認中です。</p></article>
  </div>
  <p className="note">練習場所・頻度、部員数、大会実績は確認後に掲載します。</p></div>
</section>
<section id="faq" className="block faq">
  <div className="wrap split" data-story-reveal=""><div><p className="tag">07 / FAQ</p><h2>よくある質問</h2><p className="note">ボート部としての正式回答は確認中です。</p></div>
  <div className="questions">
    <details><summary>運動経験がなくても大丈夫？</summary><p>未経験者の参加条件や練習の進め方を確認中です。</p></details>
    <details><summary>勉強と両立できる？</summary><p>練習の曜日・時間帯と、授業や試験期間の調整について確認中です。</p></details>
    <details><summary>費用はどのくらいかかる？</summary><p>部費、用具代、遠征費の目安を確認中です。</p></details>
    <details><summary>マネージャーとして参加できる？</summary><p>今年度の募集枠と担当する活動を確認中です。</p></details>
    <details><summary>体験入部の持ち物は？</summary><p>服装・持ち物・集合場所は、開催日程とあわせて掲載します。</p></details>
  </div></div>
</section>
<section id="trial" className="block trial" aria-labelledby="trial-title">
  <div className="wrap" data-story-reveal=""><p className="tag">08 / TRY ROWING</p><h2 id="trial-title">挑戦を、始めよう。</h2>
  <p>大学生活の最初の一歩を、水の上から。</p>
  <div className="trialPanel">
    <h3>体験入部・新歓イベント</h3>
    <p id="trial-status">{trialStatus}</p>
    {application && <a className="button" href={application}>体験入部に申し込む</a>}
    <a className="outline" href="#faq">よくある質問を見る</a>
  </div></div>
</section>
<StoryMotion />
</main>
<footer className="footer">
  <div className="wrap footerInner"><div className="brand"><span className="mark" aria-hidden="true">///</span><span>茨城大学ボート部<small>IBARAKI UNIVERSITY ROWING</small></span></div>
  <div className="social" aria-label="公式SNS"><span>公式SNS</span><a href={club.instagram}>Instagram</a><a href={club.x}>X</a></div>
  <a href="#home">ページ上部へ</a></div>
</footer>
</div>
<MobileNav recruit />
<aside className="dock" aria-label="体験入部へのショートカット"><a className="button" href="#trial">まずは体験してみる</a></aside>
  </div>;
}
