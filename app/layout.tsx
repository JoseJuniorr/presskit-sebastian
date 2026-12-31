import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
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
        url: '/capa-verniz.jpg',
        width: 640,
        height: 640,
        alt: 'Capa do EP Verniz, de Sebastian e o Farol',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary', // A capa é quadrada; o formato grande cortaria o título
    title: 'Sebastian e o Farol — Press Kit / EPK',
    description: 'Verniz, o novo EP, já está disponível.',
    images: ['/capa-verniz.jpg'],
  },
  icons: {
    icon: '/capa-verniz.jpg', // Usa a capa do Verniz como favicon na aba do navegador
    shortcut: '/capa-verniz.jpg',
    apple: '/capa-verniz.jpg',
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
