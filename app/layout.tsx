import type { Metadata } from 'next';

import Layout from '@/components/Layout';

import '@/styles/globals.css';
import '@/styles/themes.css';

export const metadata: Metadata = {
  title: {
    default: 'Hassam Bin Zahid | Portfolio',
    template: 'Hassam Bin Zahid | %s',
  },
  description:
    "Hassam Bin Zahid is a passionate frontend developer building websites and applications you'd love to use",
  keywords: [
    'hassam bin zahid',
    'hassam',
    'zahid',
    'web developer portfolio',
    'hassam web developer',
    'hassam developer',
    'frontend developer',
    'hassam bin zahid portfolio',
    'vscode-portfolio',
  ],
  openGraph: {
    title: "Hassam Bin Zahid's Portfolio",
    description:
      "A frontend developer building websites that you'd like to use.",
    images: ['https://imgur.com/4zi5KkQ.png'],
    url: 'https://vscode-portfolio.vercel.app',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

const themeScript = `
  (function() {
    const theme = localStorage.getItem('theme');
    if (theme) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
