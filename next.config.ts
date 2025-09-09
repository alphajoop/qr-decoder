import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    GOOGLE_VERIFICATION_CODE: process.env.GOOGLE_VERIFICATION_CODE,
  },
};

export default nextConfig;
