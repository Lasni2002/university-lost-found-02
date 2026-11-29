
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Global Styles
import './index.css';
import './App.css';

// Main Application
import App from './App.jsx';

// Application Entry Point
const rootElement = document.getElementById('root');

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);

