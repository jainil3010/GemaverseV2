const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NEXT_PUBLIC_IS_PRODUCTION !== 'true',
  swSrc: 'public/service-worker.js',
  sw: '/sw.js'
});

const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  images: {
    unoptimized: false, // Set this to false to enable image optimization
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "media.valorant-api.com",
      },
      {
        protocol: "https",
        hostname: "8nmq9kzovujdtwqq.public.blob.vercel-storage.com",
        pathname: "/**",
      },
    ],
  },
};

module.exports = withPWA(nextConfig);
