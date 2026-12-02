import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const container = document.getElementById('root')!;
const appNode = (
  <StrictMode>
    <App />
  </StrictMode>
);

// 若为 SSG 静态预渲染产物（存在真实 DOM 子节点），直接 hydrate；否则开发模式正常挂载
if (container.hasChildNodes() && container.innerHTML.trim() !== '<!--ssr-outlet-->') {
  hydrateRoot(container, appNode);
} else {
  createRoot(container).render(appNode);
}
