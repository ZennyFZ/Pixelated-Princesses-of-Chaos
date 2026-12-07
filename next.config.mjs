/** @type {import('next').NextConfig} */
const nextConfig = {
  // Self-contained server bundle for `node server.js` on the VPS.
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
