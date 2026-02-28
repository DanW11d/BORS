import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { CustomCursor } from "@/components/animation/custom-cursor";
import { Preloader } from "@/components/animation/preloader";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { I18nProvider } from "@/i18n/i18n-provider";
import { ThemeProvider } from "@/theme/theme-provider";
import { THEME_INIT_SCRIPT } from "@/theme/theme";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "BORS",
  description: "Premium fashion brand website",
  icons: {
    icon: [
      { url: "/branding/logo-lynx.png", type: "image/png", sizes: "512x512" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/branding/logo-lynx.png"],
    apple: [{ url: "/apple-icon.png", sizes: "512x512", type: "image/png" }],
  },
  openGraph: {
    title: "BORS",
    description: "Premium fashion brand website",
    images: [
      {
        url: "/branding/logo-full.png",
        width: 1920,
        height: 1080,
        alt: "BORS logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <Preloader />
        <CustomCursor />
        <ThemeProvider>
          <I18nProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
