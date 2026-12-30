import type { NextConfig } from "next";
const dev = process.env.NODE_ENV !== "production";
// Toutes les ressources (polices, images, worker PDF) sont servies par le site :
// la politique n'autorise aucune origine externe. 'unsafe-inline' reste requis
// par les scripts d'hydratation de Next.js et les styles React en ligne.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${dev ? " ws: http://localhost:*" : ""}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");
const config: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  async redirects() {
    const home="https://sali-digicom.netlify.app";
    return [
      {source:"/",destination:home+"/services/popcard",permanent:false},
      {source:"/app",destination:home+"/mon-espace",permanent:false},
      {source:"/app/profile",destination:home+"/mon-espace/profil",permanent:false},
      {source:"/app/account",destination:home+"/mon-espace/securite",permanent:false},
      {source:"/connexion",destination:home+"/mon-espace",permanent:false},
      ...["inscription","verification","mot-de-passe-oublie","reinitialisation","conditions","apercu"].map(name=>({
        source:"/"+name,destination:home+"/"+name,permanent:false
      })),
      ...["app","p","production"].map(name=>({
        source:"/"+name+"/:rest+",destination:home+"/"+name+"/:rest+",permanent:false
      }))
    ];
  },
  async headers() {
    return [
      {
        // /api/files garde sa propre politique, plus stricte (sandbox).
        source: "/((?!api/files/).*)",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
export default config;
