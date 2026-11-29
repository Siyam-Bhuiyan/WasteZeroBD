/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    typescript: {
      ignoreBuildErrors: true,
    },
    eslint: {
      ignoreDuringBuilds: true,
    },
    devIndicators: {
        buildActivity: false, // Disable build activity indicator
        autoPrerender: false, // Disable red error overlay
      },
      async redirects() {
        return [
          {
            source: '/', // Root route
            destination: '/landing', // Visitors start on the landing page
            permanent: false, // Temporary, so browsers do not cache it
          },
        ];
      },
      webpack(config) {
        config.module.rules.push({
          test: /\.svg$/,
          use: ["@svgr/webpack"],
        });
        return config;
      },
  
  };
  
  export default nextConfig;