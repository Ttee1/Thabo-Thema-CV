// Safely handle environments or third-party/platform scripts that attempt to patch window.fetch
try {
  const originalFetch = window.fetch;
  let customFetch = originalFetch;
  
  // Checking if setter is missing before redefining
  const desc = Object.getOwnPropertyDescriptor(window, 'fetch') || 
               Object.getOwnPropertyDescriptor(Object.getPrototypeOf(window), 'fetch');
               
  if (!desc || !desc.set) {
    Object.defineProperty(window, 'fetch', {
      configurable: true,
      enumerable: true,
      get() {
        return customFetch || originalFetch;
      },
      set(v) {
        customFetch = v;
      }
    });
  }
} catch (e) {
  console.warn("Could not patch fetch descriptor:", e);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
