import type { Metadata } from 'next';
import { Poppins, Roboto } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from '@/components/theme-provider';

const poppins = Poppins({
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

const roboto = Roboto({
  variable: '--font-roboto',
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://qrdecoder.alphadiop.dev'),
  title: {
    default: 'QR Code Decoder',
    template: '%s | QR Decoder',
  },
  description: 'Transform your QR codes into readable content instantly.',
  keywords: ['QR Code', 'QR Decoder', 'Scan QR', 'Decode QR', 'QR Tool'],
  authors: [{ name: 'Alpha Diop' }],
  creator: 'Alpha Diop',
  publisher: 'Alpha Diop',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'QR Code Decoder',
    description:
      'Easily upload and decode QR codes into text or URLs instantly.',
    url: 'https://qrdecoder.alphadiop.dev',
    siteName: 'QR Decoder',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'QR Code Decoder Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QR Code Decoder',
    description: 'Decode your QR codes instantly into text or links.',
    images: ['/og-image.png'],
    creator: '@alphadiop',
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION_CODE,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${roboto.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main>{children}</main>
          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
