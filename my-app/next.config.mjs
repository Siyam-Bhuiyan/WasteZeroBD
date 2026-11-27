/** @type {import('next').NextConfig} */
const nextConfig = {
    typescript: {
      ignoreBuildErrors: true,
    },
    experimental: {
      // Reports can include an image, which exceeds the 1 MB default.
      serverActions: {
        bodySizeLimit: '10mb',
      },
    },
  };

  export default nextConfig;
