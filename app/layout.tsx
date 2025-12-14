import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Next Starter",
    template: "%s · Next Starter",
  },
  description:
    "Next.js 15 App Router starter configured for React 19, strict TypeScript, Tailwind CSS 4, Framer Motion, and Three.js.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
