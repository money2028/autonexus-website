import './globals.css';
import type { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'AutoNexus - AI Agent Development & Enterprise Automation',
  description: 'Build intelligent AI agents that automate your business workflows. Custom AI solutions for enterprise efficiency.',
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