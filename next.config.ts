import type { NextConfig } from "next";
import routes from "./src/data/routes.json";

const nextConfig: NextConfig = {
  trailingSlash: true,
  output: "standalone",
  async rewrites() {
    return Object.keys(routes).filter((path) => path !== "/").map((path) => ({
      source: `${path.slice(0, -1)}.html`,
      destination: path,
    }));
  },
};

export default nextConfig;
