// vite-env.d.ts - Vite environment type declarations
// This file provides TypeScript types for Vite-specific features
// Ensures proper IntelliSense for import.meta.env and other Vite globals

/// <reference types="vite/client" />

// =============================================================================
// ENVIRONMENT VARIABLE TYPE DEFINITIONS
// =============================================================================

/**
 * Type definitions for environment variables
 * 
 * Vite exposes env variables on import.meta.env
 * Only variables prefixed with VITE_ are exposed to client code
 * 
 * This interface extends the base ImportMetaEnv to add our custom variables
 * Provides type safety and IntelliSense for environment variables
 */
interface ImportMetaEnv {
  // Groq API key for AI requests
  // Required for the application to function
  readonly VITE_GROQ_API_KEY: string;
  
  // Add additional environment variables here as needed
  // Example:
  // readonly VITE_API_URL: string;
  // readonly VITE_FEATURE_FLAG: string;
}

/**
 * Extend ImportMeta interface to include our env type
 * This ensures TypeScript knows about import.meta.env
 */
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
