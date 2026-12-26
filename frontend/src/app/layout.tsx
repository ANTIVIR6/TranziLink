import type { Metadata } from 'next';
import { Mulish, Instrument_Sans, Spline_Sans_Mono } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/contexts/ToastContext';
import { AuthProvider } from '@/contexts/AuthContext';

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-mulish',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-spline-sans-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TranziLink — La marketplace du fret en Afrique de l’Ouest',
  description:
    'Connectez votre e-commerce aux meilleurs transitaires vérifiés entre la Mauritanie, le Sénégal et l’international. Prix affichés, zones couvertes, devis rapides.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${mulish.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;400;500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Spline+Sans+Mono:wght@500&display=swap"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased">
        <ToastProvider>
          <AuthProvider>{children}</AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
