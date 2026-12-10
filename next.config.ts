import type { NextConfig } from "next";

// Sans l'URL du formulaire Tally, les boutons de la page ne mènent nulle part.
if (!process.env.NEXT_PUBLIC_TALLY_URL) {
  console.warn(
    "\n⚠  NEXT_PUBLIC_TALLY_URL n'est pas définie : les boutons ne mènent pas au formulaire Tally.\n" +
      "   En local : copie .env.example en .env.local. Sur Vercel : Settings → Environment Variables.\n",
  );
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
