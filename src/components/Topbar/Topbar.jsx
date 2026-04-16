import React from 'react';
import './topbar.css';

const ADDRESS    = 'г. Саратов, Волжский р-н, ПГК Волгарь-2';
const EMAIL      = 'miskadog@mail.ru';
const PHONE_HUM  = '+7 (967) 501-77-75';
const PHONE_E164 = '79675017775';
const WHATSAPP   = `https://wa.me/${PHONE_E164}`;
const TELEGRAM   = 'https://t.me/FIL_ohrana'; // публичная ссылка на Telegram

// Точные координаты (lat, lon)
const LAT = 51.564177;
const LON = 46.053676;

// Ссылка на Яндекс.Карты по координатам с меткой и нужным зумом
// ll — центр карты, pt — метка в точке (можно добавить ,pm2rdm для «красной», оставим дефолт)
const YM_LINK = `https://yandex.ru/maps/?ll=${encodeURIComponent(`${LON},${LAT}`)}&z=17&pt=${encodeURIComponent(`${LON},${LAT}`)}`;

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="topbar__inner">
        <div className="topbar__row">
          {/* Адрес: кликабельно в Яндекс.Карты (по координатам) */}
          <a
            className="topbar__item"
            href={YM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            title="Открыть в Яндекс Картах"
          >
            <svg className="topbar__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5.001 2.5 2.5 0 0 1 0 5Z"
              />
            </svg>
            <span>{ADDRESS}</span>
          </a>

          {/* Email */}
          <a className="topbar__item" href={`mailto:${EMAIL}`}>
            <svg className="topbar__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 
                2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"
              />
            </svg>
            <span>{EMAIL}</span>
          </a>

          {/* Телефон */}
          <a className="topbar__item" href={`tel:+${PHONE_E164}`}>
            <svg className="topbar__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M6.62 10.79a15.054 15.054 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 .98-.26c1.07.27 2.21.41 3.38.41a1 1 0 0 1 1 1V21a1 1 0 0 1-1 1C10.85 22 2 13.15 2 2a1 1 0 0 1 1-1h3.67a1 1 0 0 1 1 1c0 1.17.14 2.31.41 3.38a1 1 0 0 1-.26.98l-2.2 2.2Z"
              />
            </svg>
            <span>{PHONE_HUM}</span>
          </a>

          {/* WhatsApp */}
          <a
            className="topbar__item"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <svg className="topbar__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20.52 3.48A11.78 11.78 0 0 0 12 0 11.83 11.83 0 0 0 0 12a11.7 11.7 0 0 0 1.6 6L0 24l6.2-1.62A11.82 11.82 0 0 0 12 24a11.83 11.83 0 0 0 12-12 11.78 11.78 0 0 0-3.48-8.52ZM12 21.5a9.5 9.5 0 0 1-4.85-1.34l-.35-.21-3.7.97.99-3.61-.23-.37a9.62 9.62 0 1 1 8.14 4.56Zm5.45-7.11c-.3-.15-1.78-.88-2.06-.98s-.48-.15-.68.15-.78.98-.95 1.18-.35.22-.65.07a7.69 7.69 0 0 1-2.27-1.4 8.54 8.54 0 0 1-1.6-2 1.77 1.77 0 0 1 .1-1.67c.17-.22.38-.48.55-.73s.23-.37.35-.62.06-.48-.02-.67-.67-1.62-.92-2.21c-.24-.58-.49-.5-.67-.5H7.5a1.45 1.45 0 0 0-1 .47 4.2 4.2 0 0 0-1.33 3.12 7.3 7.3 0 0 0 1.52 3.9 16.64 16.64 0 0 0 6.37 5.53c.89.38 1.58.61 2.12.78a5.1 5.1 0 0 0 2.34.14 3.81 3.81 0 0 0 2.5-1.78 3.18 3.18 0 0 0 .22-1.78c-.1-.14-.27-.22-.47-.32Z"
              />
            </svg>
            <span className="topbar__label--hidden">WhatsApp</span>
          </a>

          {/* Telegram */}
          <a
            className="topbar__item"
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            title="Написать в Telegram"
          >
            <svg className="topbar__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M9.04 15.64 8.9 19.7a.8.8 0 0 0 1.25.68l2.86-1.96 4.64 3.4a1 1 0 0 0 1.57-.6L24 2.5a1 1 0 0 0-1.35-1.12L1.11 9.7a1 1 0 0 0 .01 1.86l5.94 2.27 10.64-8.28-8.65 10.09Z"
              />
            </svg>
            <span className="topbar__label--hidden">Telegram</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
