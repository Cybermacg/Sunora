import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import viteImagemin from "vite-plugin-imagemin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
      tailwindcss(),
      viteImagemin({
      gifsicle: { optimizationLevel: 7, interlaced: false },
      optipng: { optimizationLevel: 7 },
      mozjpeg: { quality: 75 }, // Higher compression for JPEGs
      pngquant: { quality: [0.9, 1], speed: 4 },
      webp: { quality: 75 }, // Convert/Compress WebP
    }),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
