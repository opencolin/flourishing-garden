import type { Metadata } from "next";
// Self-hosted OFL faces (free; swap seam = the --font-* vars in globals.css).
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/pixelify-sans";
import "@fontsource-variable/archivo";
import "@fontsource/tinos/400.css";
import "@fontsource/tinos/700.css";
import "@fontsource/vt323/400.css";
import "./globals.css";
import { site } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    url: site.url,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="paper" className="h-full" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('hg-theme');if(t==='phosphor'||t==='paper'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border-2 focus:border-frame focus:bg-canvas focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
