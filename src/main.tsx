import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import App from './App.tsx';
import './index.css';

/* Page views are sent by hand (see trackView): the terminal moves between
   /, /blog and /blog/<id> with replaceState, which auto-tracking can miss. */
inject({ mode: import.meta.env.PROD ? 'production' : 'development', disableAutoTrack: true });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
