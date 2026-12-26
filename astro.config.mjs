import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://portofolio-habibi23.vercel.app",
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
