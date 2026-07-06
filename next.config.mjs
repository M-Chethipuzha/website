/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow the tokenless GitHub contribution chart fallback (ghchart.rshah.org)
    // and GitHub avatars if you ever want to render them with next/image.
    remotePatterns: [
      { protocol: "https", hostname: "ghchart.rshah.org" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
