// vite.config.ts - Vite build configuration for React + TypeScript
// This file configures the Vite bundler for our React application

import { defineConfig } from 'vite'; // Import Vite's configuration helper
import react from '@vitejs/plugin-react'; // Import React plugin for JSX/TSX support

// Export Vite configuration object
// https://vitejs.dev/config/
export default defineConfig({
  // Register the React plugin to enable:
  // - JSX/TSX transformation
  // - Fast Refresh (HMR) for React components
  // - Automatic JSX runtime
  plugins: [react()],
  
  // Server configuration for development
  server: {
    // Port 3000 is standard for React development
    port: 3000,
    // Open browser automatically when dev server starts
    open: true,
  },
  
  // Build configuration for production
  build: {
    // Output directory for production build
    outDir: 'dist',
    // Generate source maps for debugging production issues
    sourcemap: true,
  },
  
  // Define environment variable prefix
  // Only variables starting with VITE_ will be exposed to client code
  // This is a security measure to prevent accidental exposure of secrets
  envPrefix: 'VITE_',
});
