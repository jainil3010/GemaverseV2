/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify:true,
  output:'export',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
// module.exports = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "lh3.googleusercontent.com",
//       },
//       {
//         protocol: "https",
//         hostname: "gemaverse.s3.ap-south-1.amazonaws.com",
//       },
//     ],
//   },
// };
