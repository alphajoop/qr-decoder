import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    GOOGLE_VERIFICATION_CODE: process.env.GOOGLE_VERIFICATION_CODE,
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
