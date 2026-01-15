// main.tsx - Application entry point
// This file bootstraps the React application and mounts it to the DOM
// Vite uses this as the main entry point specified in index.html

import React from 'react';
// Import createRoot from React 18's new root API
// This enables concurrent features and improved performance
import ReactDOM from 'react-dom/client';
// Import the root App component
import App from './App';
// Import global CSS styles
import './index.css';

// =============================================================================
// APPLICATION BOOTSTRAP
// =============================================================================

/**
 * Application initialization
 * 
 * Steps:
 * 1. Find the root DOM element (defined in index.html)
 * 2. Create a React root using the new React 18 API
 * 3. Render the App component wrapped in StrictMode
 * 
 * StrictMode benefits:
 * - Identifies unsafe lifecycle methods
 * - Warns about legacy string ref usage
 * - Detects unexpected side effects
 * - Helps find issues during development
 */

// Get the root DOM element where React will mount
// This element is defined in index.html with id="root"
const rootElement = document.getElementById('root');

// Type guard to ensure root element exists
// This prevents null errors and helps TypeScript understand the type
if (!rootElement) {
  // Throw an error if root element is missing
  // This should never happen if index.html is correct
  throw new Error(
    'Failed to find the root element. Make sure index.html has a div with id="root"'
  );
}

// Create a React root using the new React 18 API
// This replaces the old ReactDOM.render() method
const root = ReactDOM.createRoot(rootElement);

// Render the application
// StrictMode wraps the app for additional development checks
root.render(
  // StrictMode is a development tool that:
  // - Runs effects twice to catch side effect bugs
  // - Warns about deprecated APIs
  // - Helps ensure components are resilient
  <React.StrictMode>
    {/* App is the root component containing all other components */}
    <App />
  </React.StrictMode>
);
