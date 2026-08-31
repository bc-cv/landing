import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://cbc-connectomics.donglai-wei-3436.chatgpt.site'),
  title: {
    default: 'CBC — Connectomics at Boston College',
    template: '%s — CBC',
  },
  description:
    'CBC is a small research group at Boston College working on trustworthy analysis for 3D brain microscopy.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'CBC — Connectomics at Boston College',
    description: 'Data, models, and evaluation for trustworthy 3D brain microscopy.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'CBC — Connectomics at Boston College',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CBC — Connectomics at Boston College',
    description: 'Data, models, and evaluation for trustworthy 3D brain microscopy.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
