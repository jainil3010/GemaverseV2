const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: false,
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
        hostname: "gemaverse-assets.s3.ap-south-1.amazonaws.com",
      },
    ],
  },
};

module.exports = withPWA(nextConfig);
