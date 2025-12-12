import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { LanguageProvider } from '@/contexts/language-context';
import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import BackgroundImage from '@/components/BackgroundImage';

export const metadata: Metadata = {
  title: '3D Developer Portfolio',
  description: 'A modern 3D MERN Stack Developer Portfolio',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
          <LanguageProvider>
            <Preloader />
            <div className="hidden md:block">
              <CustomCursor />
            </div>
            <div className="relative min-h-screen">
              <BackgroundImage />
              <div className="relative z-10">{children}</div>
            </div>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
