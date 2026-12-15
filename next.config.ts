import type { NextConfig } from "next";

const extraOrigins: string[] = [];
if (process.env.APP_URL) {
  try {
    extraOrigins.push(new URL(process.env.APP_URL).hostname);
  } catch {
    // Ignore malformed APP_URL
  }
}

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    "**.run.app",
    "*.*.run.app",
    "*.run.app",
    "**.googleusercontent.com",
    "**.google.com",
    "*.google.com",
    "localhost",
    "127.0.0.1",
    ...extraOrigins,
  ],
};

export default nextConfig;
