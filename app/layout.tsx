import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://cbc-connectomics.donglai-wei-3436.chatgpt.site'),
  title: {
    default: 'AI4Neuroscience Lab at Boston College',
    template: '%s — AI4Neuroscience Lab at Boston College',
  },
  description:
    'AI4Neuroscience Lab at Boston College develops data, models, and evaluation tools for trustworthy 3D brain microscopy.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'AI4Neuroscience Lab at Boston College',
    description: 'Data, models, and evaluation for trustworthy 3D brain microscopy.',
    type: 'website',
    images: [
      {
        url: '/hero-connectome.jpg',
        width: 2662,
        height: 2892,
        alt: 'Colorized connectome reconstruction',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI4Neuroscience Lab at Boston College',
    description: 'Data, models, and evaluation for trustworthy 3D brain microscopy.',
    images: ['/hero-connectome.jpg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
