import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { onCLS, onFCP, onLCP, onTTFB } from 'web-vitals';
import App from './App.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

// Метрики загрузки выводятся в DevTools → Console
const log = (metric) => console.log(`[web-vitals] ${metric.name}: ${metric.value.toFixed(2)}`);
onFCP(log);
onLCP(log);
onCLS(log);
onTTFB(log);
