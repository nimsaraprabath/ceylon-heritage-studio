import type { NextConfig } from 'next';

const hostingExport = process.env.FIREBASE_HOSTING_EXPORT === '1';

const config: NextConfig = {
  ...(hostingExport ? { output: 'export', images: { unoptimized: true } } : {}),
  experimental: { turbopackPluginRuntimeStrategy: 'workerThreads' },
};

export default config;
