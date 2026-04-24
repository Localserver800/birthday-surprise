/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/birthday-surprise',
  assetPrefix: '/birthday-surprise/',
};

export default nextConfig;