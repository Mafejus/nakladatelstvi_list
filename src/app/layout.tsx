import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Script from 'next/script';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
const inter = Inter({ subsets: ['latin'] });
export const metadata: Metadata = {
  title: 'Nakladatelství List',
  description:
    'Vydáváme knihy pro děti a mládež. Naše knihy jsou plné dobrodružství, napětí a záhad. Věříme, že každý si u nás najde to své.',
  metadataBase: new URL('https://nakladatelstvi-list.cz/'),
  keywords: ['Knihy', 'Madlen', 'dobrodružství', 'fantasy', 'tajemná věž'],
  openGraph: {
    title: 'Nakladatelství List - Vydáváme knihy pro děti a mládež',
    type: 'website',
    url: 'https://nakladatelstvi-list.cz/Home-list.svg',
    siteName: 'Nakladatelství List',
    description:
      'Vydáváme knihy pro děti a mládež. Naše knihy jsou plné dobrodružství, napětí a záhad. Věříme, že každý si u nás najde to své.',
    images: [
      {
        url: 'https://nakladatelstvi-list.cz/Home-list.svg',
        width: 1200,
        height: 630,
        alt: 'Nakladatelství List',
      },
    ],
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <head>
        {/* <Script async src='https://www.googletagmanager.com/gtag/js?id=G-PCHLS0BV8R'></Script>
        <Script id='google-analytics'>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            
            gtag('config', 'G-PCHLS0BV8R');
            `}
        </Script> */}
      </head>
      <body className={inter.className}>
        <div className='text-white font-serif'>
          <div className=''>
            <Navbar />
            <div className='font-semibold'>{children}</div>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
