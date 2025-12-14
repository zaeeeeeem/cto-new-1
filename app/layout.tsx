import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'NEON RAID',
  description: 'A colorful minimalist arcade roguelite.'
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh bg-zinc-950 text-zinc-100 antialiased">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(80rem_40rem_at_top,rgba(56,189,248,0.14),transparent_60%),radial-gradient(60rem_30rem_at_30%_30%,rgba(168,85,247,0.14),transparent_60%),radial-gradient(60rem_30rem_at_70%_65%,rgba(34,197,94,0.12),transparent_60%)]" />
        {children}
      </body>
    </html>
  );
}
