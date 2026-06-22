/**
 * AI Legal Aid System — Root Layout
 * Premium dark-mode-first layout with Outfit + Inter fonts
 */
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'JusticeAI — AI Legal Assistance for Everyone',
  description:
    'Upload documents, understand your rights, receive AI-powered legal guidance, and connect with verified advocates instantly. Justice Powered by Intelligence.',
  keywords: [
    'AI legal aid',
    'legal assistance',
    'document analysis',
    'FIR analyzer',
    'traffic challan',
    'consumer complaint',
    'lawyer marketplace',
    'India legal tech',
  ],
  openGraph: {
    title: 'JusticeAI — AI Legal Assistance for Everyone',
    description:
      'Upload documents, understand your rights, receive AI-powered legal guidance, and connect with verified advocates instantly.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
        style={{ backgroundColor: '#050816' }}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}