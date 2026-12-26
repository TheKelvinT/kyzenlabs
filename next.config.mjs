/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain files in out/ for Cloudflare Pages. Anything that needs a server lives in functions/.
  output: 'export',
}

export default nextConfig
