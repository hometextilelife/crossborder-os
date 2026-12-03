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

// 若为 SSG 静态预渲染产物（存在真实 DOM 子节点且非 SPA fallback 首页），直接 hydrate；否则安全挂载
const isSsrDom = container.hasChildNodes() && container.innerHTML.trim() !== '<!--ssr-outlet-->';
if (isSsrDom) {
  hydrateRoot(container, appNode, {
    onRecoverableError: () => {
      // 忽略 SPA rewrite fallback 下的轻量 hydration 差异
    },
  });
} else {
  createRoot(container).render(appNode);
}
