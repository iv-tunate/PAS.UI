import ScrollProgress from "@/components/ui/ScrollProgress";
import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { ContentProvider } from "@/contexts/ContentContext";
import { optimizedImage } from "@/lib/cloudinary";

export const metadata: Metadata = {
  title: "Akintola Samuel",
  description:
    "Teaching, courses, and books from Akintola Samuel — Founder and Senior Pastor of Gateway Nation.",
  icons: {
    icon: [
      { url: "/brand/akintola-logo.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/brand/akintola-logo.svg",
    apple: "/brand/akintola-logo.svg",
  },
  openGraph: {
    title: "Akintola Samuel",
    description:
      "Teaching, courses, and books from Akintola Samuel — Founder and Senior Pastor of Gateway Nation.",
    url: "https://akintolasamuel.netlify.app",
    siteName: "Akintola Samuel",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Akintola Samuel — Pastor · Teacher · Author",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akintola Samuel",
    description:
      "Teaching, courses, and books from Akintola Samuel — Founder and Senior Pastor of Gateway Nation.",
    images: ["/opengraph-image"],
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored ? stored : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch (e) {}
})();
`;

function getServerApiUrl(): string {
  const env = (process.env.NEXT_PUBLIC_API_URL || "").trim().replace(/\/+$/, "");
  if (!env) return "http://localhost:8080/api/v1";
  return env.endsWith("/api/v1") ? env : `${env}/api/v1`;
}

async function fetchInitialContent(): Promise<Record<string, string> | undefined> {
  try {
    const res = await fetch(`${getServerApiUrl()}/content`, {
      next: { revalidate: 30 },
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return undefined;
    const envelope = (await res.json()) as { success?: boolean; data?: Record<string, string> };
    if (envelope?.success && envelope.data && typeof envelope.data === "object") {
      return envelope.data;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialContent = await fetchInitialContent();
  const rawHero = initialContent?.["hero.photo"] || initialContent?.["hero.image"] || "";
  const heroPreload = rawHero ? optimizedImage(rawHero, 1600) : "";

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/svg+xml" href="/brand/akintola-logo.svg" />
        <link rel="apple-touch-icon" href="/brand/akintola-logo.svg" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {heroPreload && <link rel="preload" as="image" href={heroPreload} fetchPriority="high" />}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="font-body bg-paper text-ink dark:bg-ink dark:text-paper transition-colors duration-300"
      >
        <ScrollProgress />
        <AuthProvider>
          <ContentProvider initialContent={initialContent}>{children}</ContentProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
