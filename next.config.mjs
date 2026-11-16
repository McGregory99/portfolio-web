// Radar de Clientes is a separate static Vercel project (radar-clientes), served here under /radar-de-clientes.
const RADAR = 'https://radar-clientes-plum.vercel.app';

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/radar-clientes/:path*', destination: '/radar-de-clientes', permanent: true }];
  },
  async rewrites() {
    return [
      { source: '/radar-de-clientes', destination: `${RADAR}/radar-de-clientes/` },
      { source: '/radar-de-clientes/:path*', destination: `${RADAR}/radar-de-clientes/:path*` },
    ];
  },
};

export default nextConfig;
