import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  title: 'Gemini Watermark Remover — Vercel Design Studio',
  description: 'Precision client-side and pipeline watermark remover for Google Gemini & Veo videos and images.',
  keywords: 'gemini watermark remover, veo video remover, remove gemini watermark, google ai watermark',
  icons: {
    icon: [
      { url: `${basePath}/favicon.png`, sizes: '32x32', type: 'image/png' },
      { url: `${basePath}/favicon.ico` },
    ],
    apple: [
      { url: `${basePath}/apple-touch-icon.png` },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" sizes="32x32" href={`${basePath}/favicon.png`} />
        <link rel="icon" type="image/x-icon" href={`${basePath}/favicon.ico`} />
        <link rel="apple-touch-icon" href={`${basePath}/apple-touch-icon.png`} />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
