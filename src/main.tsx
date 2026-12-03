import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import { installNet, setSw } from './app/lib/net';
import { startOutbox } from './app/lib/outbox';
// self-hosted variable fonts (SIL Open Font Licence), bundled from npm: no request to a font CDN
import '@fontsource-variable/fraunces';
import '@fontsource-variable/inter';
import './app/styles.css';

installNet();
startOutbox();

// Offline mode (NEXORA AI): the service worker is built with the production bundle only.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then((reg) => {
      setSw(navigator.serviceWorker.controller ? 'active' : 'installing');
      reg.addEventListener('updatefound', () => setSw(navigator.serviceWorker.controller ? 'active' : 'installing'));
      navigator.serviceWorker.ready.then(() => setSw(navigator.serviceWorker.controller ? 'active' : 'installing'));
    }).catch(() => setSw('none'));
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
