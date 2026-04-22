/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  swcMinify: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.googleusercontent.com' },
      { protocol: 'https', hostname: '**.githubusercontent.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        ],
      },
    ];
  },
  webpack: (config, { isServer, dev }) => {
    if (!dev && !isServer) {
      // onnxruntime-web의 prebuilt .mjs 자산이 ESM 문법(import.meta 등)을 포함하는데
      // Next 기본 minifier가 module 모드로 처리하지 못해 빌드가 깨진다.
      // 클라이언트 production minimizer를 module 모드의 Terser + CssMinimizer로 교체.
      const TerserPlugin = require('terser-webpack-plugin');
      const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
      config.optimization = config.optimization || {};
      config.optimization.minimize = true;
      config.optimization.minimizer = [
        new TerserPlugin({
          terserOptions: {
            module: true,
            compress: { ecma: 2020 },
            mangle: true,
            format: { comments: false },
          },
          extractComments: false,
        }),
        new CssMinimizerPlugin(),
      ];
    }
    return config;
  },
};
module.exports = nextConfig;
