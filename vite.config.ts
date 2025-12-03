import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Charge les variables d'environnement selon le mode (development/production)
  const env = loadEnv(mode, (process as any).cwd(), '');

  return {
    resolve: {
      alias: {
        '@components': path.resolve(__dirname, './src/components'),
        '@pages': path.resolve(__dirname, './src/pages'),
        '@contexts': path.resolve(__dirname, './src/contexts'),
        '@utils': path.resolve(__dirname, './src/utils'),
      },
    },
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['icon.svg', 'hero-cammimmo.jpeg', 'robots.txt'],
        manifest: {
          short_name: "CAMMIMMO",
          name: "CAMMIMMO Immobilier",
          id: "/?source=pwa",
          start_url: "/",
          display: "standalone",
          orientation: "portrait",
          background_color: "#ffffff",
          theme_color: "#14532D",
          description: "Trouvez, comparez et visitez les meilleurs biens immobiliers au Burkina Faso.",
          categories: ["lifestyle", "business", "utilities"],
          icons: [
            {
              src: "/icon.svg",
              sizes: "192x192",
              type: "image/svg+xml",
              purpose: "any maskable"
            },
            {
              src: "/icon.svg",
              sizes: "512x512",
              type: "image/svg+xml",
              purpose: "any maskable"
            }
          ]
        }
      })
    ],
    // SECURED: API Key removed from client-side definition
    define: {
      // 'process.env.API_KEY': JSON.stringify(env.API_KEY) // REMOVED FOR SECURITY
    },
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
          secure: false,
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            // genai: ['@google/genai'], // REMOVED: Not used in client anymore
          },
        },
      },
    }
  };
});