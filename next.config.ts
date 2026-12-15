import type { NextConfig } from "next";
import { REMOVED } from "./src/content/removed";
import { SHOW_RESIDENCY } from "./src/content/flags";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      ...(SHOW_RESIDENCY
        ? []
        : [
            { source: "/lp/ishlash-huquqi-vizasi", destination: "/lp", statusCode: 302 },
            { source: "/ru/lp/ishlash-huquqi-vizasi", destination: "/ru/lp", statusCode: 302 },
          ]),
      { source: "/viza", destination: "/talaba-vizasi", permanent: true },
      { source: "/ru/viza", destination: "/ru/talaba-vizasi", permanent: true },
      { source: "/privacy", destination: "/maxfiylik-siyosati", permanent: true },
      { source: "/ru/maxfiylik-siyosati", destination: "/ru/privacy", permanent: true },
      ...Object.entries(REMOVED).flatMap(([slug, to]) => [
        { source: `/maqolalar/${slug}`, destination: to, permanent: true },
        { source: `/ru/maqolalar/${slug}`, destination: `/ru${to}`, permanent: true },
      ]),
    ];
  },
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
