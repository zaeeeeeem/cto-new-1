import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3D Hero Landing",
  description: "Landing page with 3D hero section",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
