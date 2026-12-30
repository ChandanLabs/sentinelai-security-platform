/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? "/sentinelai-security-platform" : "";
const securityHeaders = [
  { key:"X-Content-Type-Options", value:"nosniff" },
  { key:"X-Frame-Options", value:"DENY" },
  { key:"Referrer-Policy", value:"strict-origin-when-cross-origin" },
  { key:"Permissions-Policy", value:"camera=(), microphone=(), geolocation=()" },
];
const nextConfig = {
  output: isGitHubPages ? "export" : "standalone",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
  ...(!isGitHubPages ? { async headers() { return [{ source:"/(.*)", headers:securityHeaders }]; } } : {}),
};
export default nextConfig;
