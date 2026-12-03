import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Museum from './h46/Museum';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Museum />
  </StrictMode>,
);
