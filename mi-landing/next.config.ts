import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Esto es necesario para que las imágenes funcionen en Netlify sin un servidor de Next.js
  },
};

export default nextConfig;