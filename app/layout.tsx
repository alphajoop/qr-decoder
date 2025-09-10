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

export async function generateMetadata(): Promise<Metadata> {
  // Par défaut, on utilise les métadonnées en anglais
  const defaultMessages = (await import('../messages/en.json')).default;

  // Pour le layout racine, on utilise toujours l'anglais comme langue par défaut
  // car c'est la page de redirection vers la langue appropriée
  const metadata = defaultMessages.metadata;

  return {
    metadataBase: new URL('https://qrdecoder.alphadiop.dev'),
    title: {
      default: metadata.title,
      template: '%s | QR Decoder',
    },
    description: metadata.description,
    keywords: metadata.keywords.split(', '),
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
      title: metadata.title,
      description: metadata.description,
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
      alternateLocale: ['fr_FR'],
    },
    alternates: {
      canonical: 'https://qrdecoder.alphadiop.dev',
      languages: {
        en: 'https://qrdecoder.alphadiop.dev/en',
        fr: 'https://qrdecoder.alphadiop.dev/fr',
      },
    },
    twitter: {
      card: 'summary_large_image',
      title: metadata.title,
      description: metadata.description,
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
}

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
