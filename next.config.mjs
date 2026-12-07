/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "jjcsystems.com" },
      { protocol: "https", hostname: "www.jjcsystems.com" },
    ],
  },
  experimental: {
    agentUpgrade: 'security',
  },
};

export default nextConfig;
