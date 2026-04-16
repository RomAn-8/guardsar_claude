import React, { useEffect, useRef, useState } from 'react';

/**
 * Подгрузка внешнего скрипта один раз.
 * Если скрипт уже есть на странице — повторно не грузим.
 */
function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    // Уже инициализировано
    if (window.ymaps && window.ymaps.ready) return resolve();

    // Уже вставлен <script>, просто ждём его загрузки
    const existed = Array.from(document.scripts).find((s) => s.src.startsWith(src));
    if (existed) {
      existed.addEventListener('load', resolve, { once: true });
      existed.addEventListener('error', reject, { once: true });
      return;
    }

    // Вставляем скрипт
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

/**
 * Ленивая Яндекс.Карта.
 *
 * Props:
 * - center: [lat, lon]        — центр карты (по умолчанию новые координаты)
 * - zoom: number              — зум
 * - apiKey?: string           — ключ API; если не передан, всё равно сработает (если у вас так настроено)
 * - className?: string        — CSS-класс контейнера (по умолчанию 'yamap')
 * - fillParent?: boolean      — если true, занимает 100% ширины/высоты родителя (без aspect-ratio)
 * - rootMargin?: string       — отступ срабатывания IntersectionObserver (по умолчанию '0px')
 */
export default function MapLazy({
  center = [51.564177, 46.053676], // <-- новые координаты по умолчанию
  zoom = 13,
  apiKey,
  className = 'yamap',
  fillParent = false,
  rootMargin = '0px',
}) {
  const hostRef = useRef(null);
  const mapRef = useRef(null);         // инстанс карты
  const [shouldLoad, setShouldLoad] = useState(false);

  // Следим, когда блок попадает в вьюпорт
  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin } // пример: '400px 0px' — предзагрузка заранее
    );

    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  // Инициализация карты, когда пора
  useEffect(() => {
    let canceled = false;

    async function init() {
      try {
        const base = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU';
        const src = apiKey ? `${base}&apikey=${encodeURIComponent(apiKey)}` : base;

        await loadScriptOnce(src); // грузим именно src (учтёт apiKey)
        if (canceled) return;

        const { ymaps } = window;
        if (!ymaps) return;

        await new Promise((r) => ymaps.ready(r));
        if (canceled || !hostRef.current) return;

        const map = new ymaps.Map(
          hostRef.current,
          {
            center,
            zoom,
            controls: ['zoomControl'],
          },
          { suppressMapOpenBlock: true }
        );

        // Простейшая метка
        const placemark = new ymaps.Placemark(center, {}, { preset: 'islands#redIcon' });
        map.geoObjects.add(placemark);
        map.behaviors.enable('scrollZoom');

        mapRef.current = map;
      } catch (e) {
        // тихий фолбэк — просто пустой контейнер
      }
    }

    if (shouldLoad && !mapRef.current) init();

    return () => {
      canceled = true;
      if (mapRef.current) {
        mapRef.current.destroy();
        mapRef.current = null;
      }
    };
  }, [shouldLoad, apiKey, center, zoom]);

  // Контейнер: сохраняем как было
  const style = fillParent
    ? { width: '100%', height: '100%', border: 0, borderRadius: 8, overflow: 'hidden' }
    : { width: '100%', aspectRatio: '4 / 3', border: 0, borderRadius: 8, overflow: 'hidden' };

  return (
    <div
      ref={hostRef}
      className={className}
      style={style}
      aria-label="Карта проезда"
      role="region"
    />
  );
}
