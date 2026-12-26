import path from 'node:path';
import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  basePath: process.env.BASE_PATH,
  reactStrictMode: true,
  // Keep the project self-contained even when it sits inside another repository.
  turbopack: { root: path.resolve(__dirname) },
};

export default config;
