import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
// self-hosted variable fonts (SIL Open Font Licence), bundled from npm: no request to a font CDN
import '@fontsource-variable/fraunces';
import '@fontsource-variable/inter';
import './app/styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
