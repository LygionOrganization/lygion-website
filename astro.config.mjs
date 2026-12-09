import { readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

async function removeProductDetailExports(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const entryPath = join(directory, entry.name);
    if (entry.name === "dp") {
      await rm(entryPath, { recursive: true, force: true });
    } else {
      await removeProductDetailExports(entryPath);
    }
  }
}

export default defineConfig({
  site: "https://lygion.ai",
  base: process.env.PUBLIC_BASE_PATH || "/",
  output: "static",
  integrations: [{
    name: "exclude-product-detail-exports",
    hooks: {
      // Astro copies public/ regardless of .gitignore when building locally.
      "astro:build:done": async ({ dir }) => {
        await removeProductDetailExports(fileURLToPath(new URL("product-pages/", dir)));
      }
    }
  }]
});
