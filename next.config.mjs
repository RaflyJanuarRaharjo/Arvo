import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lock the project root (avoids "multiple lockfiles" warning)
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
