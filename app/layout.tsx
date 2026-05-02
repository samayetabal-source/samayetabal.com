import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Policy Researcher | Personal Website',
  description: 'Policy research, legislative analysis, and public affairs portfolio.',
  keywords: ['policy researcher', 'public policy', 'parliament', 'research papers']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
