import type { NextConfig } from 'next';

// The board moved to Claude on 20 Dec 2026. Send people there; leave /api and /auth working.
const NEW_BOARD = 'https://claude.ai/artifact/WSYDgDaKEaAypdUrMijB5U';

const nextConfig: NextConfig = {
  async redirects() {
    return ['/', '/login', '/board', '/live', '/today'].flatMap((source) => [
      { source, destination: NEW_BOARD, permanent: false },
      ...(source === '/' ? [] : [{ source: `${source}/:path*`, destination: NEW_BOARD, permanent: false }]),
    ]);
  },
};

export default nextConfig;
