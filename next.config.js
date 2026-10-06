/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A landing de IXC + OPA Suite agora vive no Monit360.
  async redirects() {
    return [{ source: '/ixc-opa-suite', destination: 'https://www.monit360.solutions/ixc-opa-suite', permanent: true }];
  },
}

module.exports = nextConfig
