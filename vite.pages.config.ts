import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { homepage } from "./package.json";

const pagesBasePath = process.env["PAGES_BASE_PATH"] ?? new URL(homepage).pathname;

export default defineConfig({
  vite: { base: pagesBasePath || "/" },
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
    prerender: { enabled: true },
  },
});
