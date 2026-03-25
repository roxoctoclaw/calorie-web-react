/**
 * @fileoverview Application entry point
 * @description React root rendering - mounts the App component to the DOM
 * @author Calorie Helper Team
 * @since 2024
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

/**
 * @description Mounts the React application to the root DOM element
 * @returns {void}
 * 
 * @example
 * // Entry point - no direct usage, called automatically on page load
 * // Renders: <App /> inside StrictMode for development checks
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
