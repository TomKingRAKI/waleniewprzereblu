import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Walenie w Przeręblu | Morsowanie Experience",
  description: "Join the Pod. A community dedicated to cold-water swimming (morsowanie) and the transformative power of ice bathing. Experience the deep freeze and awaken the human fire within.",
  keywords: ["morsowanie", "ice bathing", "cold water swimming", "Poland", "community", "wellness"],
  openGraph: {
    title: "Walenie w Przeręblu",
    description: "Join the Pod. Experience the transformative power of ice bathing.",
    type: "website",
    locale: "pl_PL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Playfair+Display:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-arctic-deep text-frostbite-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
