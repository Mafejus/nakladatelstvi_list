import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Script from 'next/script';
import Navbar from '@/components/Navbar/Navbar';
const inter = Inter({ subsets: ['latin'] });
export const metadata: Metadata = {
  title: 'Next Socials',
  description:
    'Profesionální tvorba webových stránek, správa sociálních sítí a střih videí všech druhů.',
  metadataBase: new URL('https://nextsocials.cz/'),
  keywords: ['Webové stránky', 'Správa sociálních sítí', 'střih videí', 'Next Socials'],
  openGraph: {
    title: 'Next Socials - Vaše digitální přítomnost posunuta na další úroveň',
    type: 'website',
    url: 'https://nextsocials.cz/mainPhoto_croped.jpg',
    siteName: 'Next Socials',
    description:
      'Profesionální tvorba webových stránek, správa sociálních sítí a střih videí všech druhů.',
    images: [
      {
        url: 'https://nextsocials.cz/mainPhoto_croped.jpg',
        width: 1200,
        height: 630,
        alt: 'Next Socials',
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
            {/* <Footer /> */}
          </div>
        </div>
      </body>
    </html>
  );
}
