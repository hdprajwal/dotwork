import type { Metadata } from 'next';
import { DM_Mono } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { MotionSwitch } from '@/components/motion-switch';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { Sound } from '@/components/sound';
import { DESCRIPTION, NAME, SITE_URL } from '@/lib/site';
import './globals.css';

const mono = DM_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Dotwork: micrographics for React',
    template: `%s, ${NAME}`,
  },
  description: DESCRIPTION,
  openGraph: { siteName: NAME, type: 'website' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <MotionSwitch>
            <Sound />
            <SiteHeader />
            <main className="mx-auto max-w-[960px] px-4 sm:px-6">
              {children}
            </main>
            <SiteFooter />
          </MotionSwitch>
        </ThemeProvider>
      </body>
    </html>
  );
}
