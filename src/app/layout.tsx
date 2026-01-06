import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dream Weavers | Fantasy Tábor pro Kluky",
  description: "Vstup do světa fantasy dobrodružství. Pokémon turnaje, Magic: The Gathering, historické bitvy a nezapomenutelná přátelství na letním táboře Dream Weavers.",
  keywords: ["fantasy tábor", "letní tábor", "tábor pro kluky", "Pokémon", "Magic The Gathering", "LARP", "deskové hry"],
  authors: [{ name: "Dream Weavers" }],
  openGraph: {
    title: "Dream Weavers | Fantasy Tábor pro Kluky",
    description: "Vstup do světa fantasy dobrodružství. 14 dní plných her, soutěží a nezapomenutelných zážitků.",
    url: "https://dreamweavers.cz",
    siteName: "Dream Weavers",
    locale: "cs_CZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dream Weavers | Fantasy Tábor pro Kluky",
    description: "Vstup do světa fantasy dobrodružství. 14 dní plných her, soutěží a nezapomenutelných zážitků.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
