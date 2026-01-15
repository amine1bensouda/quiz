/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export statique pour générer le dossier 'out'
  output: 'export',
  reactStrictMode: true,
  images: {
    // Désactiver l'optimisation d'images pour l'export statique
    unoptimized: true,
    domains: [
      'theschoolofmathematics.com',
      'www.theschoolofmathematics.com',
      process.env.WORDPRESS_API_URL?.replace('https://', '').replace('http://', '').split('/')[0] || ''
    ].filter(Boolean),
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.theschoolofmathematics.com',
      },
      {
        protocol: 'http',
        hostname: '**.theschoolofmathematics.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Les headers ne fonctionnent pas avec l'export statique
  // async headers() {
  //   return [
  //     {
  //       source: '/:path*',
  //       headers: [
  //         {
  //           key: 'X-DNS-Prefetch-Control',
  //           value: 'on'
  //         },
  //         {
  //           key: 'X-Frame-Options',
  //           value: 'SAMEORIGIN'
  //         },
  //         {
  //           key: 'X-Content-Type-Options',
  //           value: 'nosniff'
  //         },
  //         {
  //           key: 'X-XSS-Protection',
  //           value: '1; mode=block'
  //         },
  //         {
  //           key: 'Referrer-Policy',
  //           value: 'origin-when-cross-origin'
  //         }
  //       ]
  //     }
  //   ];
  // },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
}

module.exports = nextConfig

