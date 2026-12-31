const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];
export default {
  serverExternalPackages: ["better-sqlite3", "firebase-admin"],
  experimental: { serverActions: { bodySizeLimit: "16mb" } },
  trailingSlash: true,
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  // Khai báo chuyển hướng URL cũ tại đây.
  redirects: async () => [{ source: "/danh-muc/", destination: "/san-pham/", permanent: true }],
};
