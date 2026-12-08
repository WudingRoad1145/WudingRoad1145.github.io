/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/#my-world", permanent: true },
      { source: "/projects/:path*", destination: "/work/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
