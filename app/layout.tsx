import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./story-motion.css";
import "./mobile-story.css";

export const viewport: Viewport = { viewportFit: "cover" };

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const host = process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
export const metadata: Metadata = {
  metadataBase: new URL(host),
  title: { default: "茨城大学漕艇部", template: "%s | 茨城大学漕艇部" },
  description: "茨城大学漕艇部の活動、ブログ、OB・OGの皆さまへのご案内と新歓情報。",
  openGraph: { type: "website", locale: "ja_JP", images: ["/images/social.jpg"] },
};

export default function RootLayout({ children }: {children: ReactNode}) {
  return <html lang="ja"><body>{children}</body></html>;
}
