/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: false,
  productionBrowserSourceMaps: false,
  experimental: {
    cpus: 1,
    webpackBuildWorker: false,
  },
};

export default nextConfig;