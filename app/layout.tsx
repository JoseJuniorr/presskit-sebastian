import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#575b3a',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://presskit-sebastian.vercel.app'),
  title: 'Sebastian e o Farol — Press Kit / EPK',
  description: 'Press Kit oficial da banda Sebastian e o Farol (Campo Mourão, PR). Conheça a trajetória autoral, a discografia e o novo EP Verniz.',
  generator: 'Next.js',
  applicationName: 'Sebastian e o Farol Press Kit',
  authors: [{ name: 'Sebastian e o Farol' }],
  keywords: ['Sebastian e o Farol', 'Rock Alternativo', 'Press Kit', 'Zolpidem', 'Verniz', 'Indie Rock Brasil'],
  openGraph: {
    title: 'Sebastian e o Farol — Press Kit / EPK',
    description: 'Verniz, o novo EP, já está disponível. Conheça a trajetória autoral, discografia e materiais de imprensa.',
    url: 'https://presskit-sebastian.vercel.app',
    siteName: 'Sebastian e o Farol',
    images: [
      {
        url: '/share-verniz.jpg',
        width: 1200,
        height: 630,
        alt: 'Capa do EP Verniz, de Sebastian e o Farol',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sebastian e o Farol — Press Kit / EPK',
    description: 'Verniz, o novo EP, já está disponível.',
    images: ['/share-verniz.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
