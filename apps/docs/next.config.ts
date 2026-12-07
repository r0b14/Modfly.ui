import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ativado pelo deploy/Dockerfile; a Vercel e o `next start` usam a saída padrão.
  ...(process.env.NEXT_OUTPUT === "standalone" && {
    output: "standalone" as const,
    outputFileTracingRoot: path.join(process.cwd(), "../.."),
  }),
};

export default nextConfig;
