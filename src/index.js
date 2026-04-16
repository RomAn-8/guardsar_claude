import React from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import './index.css';

// === Анти-копирование: импорт и запуск после монтирования ===
import { enableAntiCopy } from './antiCopy';

const rootEl = document.getElementById('root');
const root = createRoot(rootEl);

root.render(<App />);

// Включаем ограничения уже после рендера,
// чтобы не мешать инициализации компонентов.
enableAntiCopy();
