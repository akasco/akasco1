/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'akasco.com',
        port: '',
        pathname: '/**', // allow all paths from akasco.com
      },
    ],
  },
};

export default nextConfig;
