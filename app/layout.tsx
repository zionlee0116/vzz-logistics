import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://vzzlogistics.com'),
  title: 'VZZ Logistics | Dump Truck Services in Cameroon',
  description: 'Request a dump truck for sand, gravel, crushed stone, soil and construction materials across Cameroon. VZZ Logistics keeps your project moving.',
  openGraph: {
    title: 'VZZ Logistics — Keep your project moving',
    description: 'Dump truck services and construction material transport in Cameroon.',
    images: [{ url: '/images/howo-classic-reference.jpg', width: 1080, height: 1080, alt: 'White HOWO trucks' }],
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/brand/favicon.png', type: 'image/png' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
};
export const viewport: Viewport = { themeColor: '#061c3c' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: `try{var p=location.pathname;if(p==='/fr'||p.indexOf('/fr/')===0){document.documentElement.lang='fr'}else if(localStorage.getItem('vzz-language')==='fr'){location.replace('/fr/')}}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
