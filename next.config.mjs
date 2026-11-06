// Radar de Clientes is a separate static Vercel project (radar-clientes), served here under /radar-clientes.
const RADAR = 'https://radar-clientes-plum.vercel.app';

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/radar-clientes', destination: `${RADAR}/radar-clientes/` },
      { source: '/radar-clientes/:path*', destination: `${RADAR}/radar-clientes/:path*` },
    ];
  },
};

export default nextConfig;
