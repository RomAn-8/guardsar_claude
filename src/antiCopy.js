// Анти-копирование (аккуратное). Подключи в index.js
export function enableAntiCopy() {
  // — запрет контекстного меню вне полей ввода
  document.addEventListener('contextmenu', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
    e.preventDefault();
  });

  // — запрет выделения старт/даблклика вне полей ввода (дополнительно к CSS)
  document.addEventListener('selectstart', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
    e.preventDefault();
  });

  // — запрет популярных сочетаний: копирование, сохранение, исходники, печать
  document.addEventListener('keydown', (e) => {
    const ctrl = e.ctrlKey || e.metaKey;
    const key = (e.key || '').toLowerCase();
    const tag = (e.target.tagName || '').toLowerCase();
    const editable = e.target.isContentEditable || tag === 'input' || tag === 'textarea';
    if (editable) return;

    // Ctrl/Cmd + C/S/U/P
    if (ctrl && ['c', 's', 'u', 'p'].includes(key)) {
      e.preventDefault();
      e.stopPropagation();
    }
    // F12 (часто открытие devtools) — не мешаем, но при желании можно блокировать:
    // if (key === 'f12') { e.preventDefault(); }
  }, true);

  // — запрет перетаскивания изображений (часто «утащить картинку»)
  document.addEventListener('dragstart', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'img') e.preventDefault();
  });
}
