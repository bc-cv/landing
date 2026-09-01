import type { Metadata } from 'next';
import './globals.css';

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_ORIGIN ??
  'https://cbc-connectomics.donglai-wei-3436.chatgpt.site/';
const heroImage = new URL(`${assetBasePath}/hero-connectome.jpg`, siteOrigin).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: 'AI4Neuroscience group',
    template: '%s — AI4Neuroscience group',
  },
  description:
    'AI4Neuroscience group develops data, models, and evaluation tools for trustworthy 3D brain microscopy at Boston College.',
  icons: { icon: `${assetBasePath}/favicon.svg` },
  openGraph: {
    title: 'AI4Neuroscience group',
    description: 'Data, models, and evaluation for trustworthy 3D brain microscopy.',
    type: 'website',
    images: [
      {
        url: heroImage,
        width: 2662,
        height: 2892,
        alt: 'Colorized connectome reconstruction',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI4Neuroscience group',
    description: 'Data, models, and evaluation for trustworthy 3D brain microscopy.',
    images: [heroImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
