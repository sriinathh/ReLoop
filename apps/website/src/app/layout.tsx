// @reloop/website — Root layout
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'ReLoop — Smart Recycling Platform', template: '%s | ReLoop' },
  description: 'ReLoop transforms waste into value with AI-powered smart recycling solutions for businesses and communities.',
  icons: { icon: '/favicon.ico' },
  openGraph: { title: 'ReLoop', description: 'Transform Waste into Value', type: 'website' },
};

export default function RootLayout({ children }: { readonly children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body className={`${poppins.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
