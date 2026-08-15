import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load all env vars (including non-VITE_ ones) into process.env so server
// routes can access SUPABASE_SERVICE_ROLE_KEY, LOVABLE_API_KEY, etc.
const serverEnv = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");
Object.assign(process.env, serverEnv);

export default defineConfig({
  nitro: { preset: 'node-server', minify: false, sourcemap: false, rollupConfig: { output: { sourcemap: false } } } as any,
  vite: {
    build: {
      minify: false,
      sourcemap: false,
      rollupOptions: {
        external: [/\.node$/, "mssql", "mssql/msnodesqlv8", "msnodesqlv8"],
      },
    },
    ssr: {
      external: ["mssql", "mssql/msnodesqlv8", "msnodesqlv8"],
    },
    optimizeDeps: {
      exclude: ["mssql", "mssql/msnodesqlv8", "msnodesqlv8"],
    },
    resolve: {
      alias: {
        "entities/lib/decode.js": path.resolve(__dirname, "node_modules/entities/lib/decode.js"),
        "entities/lib/encode.js": path.resolve(__dirname, "node_modules/entities/lib/encode.js"),
        "entities": path.resolve(__dirname, "node_modules/entities"),
      },
    },
  },
});
