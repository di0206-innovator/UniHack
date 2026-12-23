import type { Metadata } from 'next';
import { Inter, Silkscreen, Caveat, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ProductProvider } from '@/context/ProductContext';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AppShell } from '@/components/layout/AppShell';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const silkscreen = Silkscreen({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pixel',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-hand',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Forge AI | Industrial Product Intelligence Platform',
  description: 'AI-powered product intelligence, spec extraction, evidence validation, and commerce readiness for industrial catalog data.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${silkscreen.variable} ${caveat.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased font-sans transition-colors">
        <ThemeProvider>
          <AuthProvider>
            <ProductProvider>
              <AppShell>{children}</AppShell>
            </ProductProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
