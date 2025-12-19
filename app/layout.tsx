import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Morrison & Associates',
  description: 'Strategic legal counsel for complex corporate transactions, combining decades of M&A expertise with a client-focused approach that delivers measurable results',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
