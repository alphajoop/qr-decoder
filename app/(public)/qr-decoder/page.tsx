import type { Metadata } from 'next';
import QrDecoder from '@/components/QrDecoder';

export const metadata: Metadata = {
  title: 'QR Decoder',
  description: 'Transform your QR codes into readable content instantly.',
};

export default function QrDecoderPage() {
  return <QrDecoder />;
}
