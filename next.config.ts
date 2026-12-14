import type { NextConfig } from "next";
const config: NextConfig = {
  serverExternalPackages: ["exceljs"],
  outputFileTracingIncludes: { "/*": ["./database/**/*"] },
};
export default config;
