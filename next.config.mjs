/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.tcdn.com.br",
      },
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
      {
        protocol: "https",
        hostname: "cdn.awsli.com.br",
      },
      {
        protocol: "https",
        hostname: "www.pescaeciashop.com.br",
      },
    ],
  },
  experimental: {
    optimizePackageImports: [],
  },
};

export default nextConfig;
