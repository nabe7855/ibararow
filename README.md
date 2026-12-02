# 茨城大学漕艇部 Webサイト
Node.js 20.9以上。Next.js App Router / TypeScript。

```bash
npm ci
npm run dev
npm run build
```

- `/` 総合トップ・OB/OG向け案内
- `/recruit` 既存の新歓ページのNext.js版
- `/blog` 記事一覧、`/blog/<slug>` 記事詳細

## Supabase とブログ更新

1. Supabaseでプロジェクトを作成し、SQL Editorで `supabase/migrations/202612020001_create_posts.sql` を実行します。
2. `.env.example` を `.env.local` にコピーして、プロジェクトURLとpublishable keyを設定します。サイトでは公開読取用キーだけを使います。下書きと未来の公開日時の記事はデータベースのポリシーで除外されます。
3. SupabaseのTable Editorで `posts` に記事を作ります。slugには英小文字・数字・ハイフンを使います。本文はプレーンテキストで、改行を維持して表示します。公開時は `status` を `published`、`published_at` を公開日時に設定します。公開内容の再取得間隔は約60秒です。
4. 未接続時はブログに「記事は公開準備中です」と表示します。実在記事や大会結果のサンプルは入れていません。

## Vercel

プロジェクトをGitに追加してVercelでインポートし、このフォルダーをRoot Directoryに指定します。Framework PresetはNext.jsです。`SUPABASE_URL` と `SUPABASE_PUBLISHABLE_KEY` を環境変数に登録します。独自ドメインを使う場合は `SITE_URL` に https から始まる正式URLを設定します。OB・OGに共有する際はVercelの公開設定を確認してください。

## 差し替え

- `public/images/` の画像は同梱済みです。現在は生成画像です。実写を使う際は画像・代替テキスト・仮素材表記を更新してください。
- 新歓の日程・集合場所・申込先は `app/recruit/page.tsx` 冒頭の設定を更新します。
- 部の連絡先・SNSは `lib/club.ts` にあります。
