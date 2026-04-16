import React, { useRef, useState } from 'react';
import './contacts.css';
import { RiPhoneLine, RiMailLine, RiMapPin2Line, RiTelegramLine } from 'react-icons/ri';
import { FaWhatsapp } from 'react-icons/fa6';
import MapLazy from '../../components/map/MapLazy';

const ADDRESS    = 'г. Саратов, Волжский р-н, ПГК Волгарь-2';
const EMAIL      = 'miskadog@mail.ru';
const PHONE_HUM  = '+7 (967) 501-77-75';
const PHONE_E164 = '79675017775';
const WHATSAPP   = `https://wa.me/${PHONE_E164}`;
const TELEGRAM   = 'https://t.me/FIL_ohrana';

const YANDEX_API_KEY = ''; // 'ВАШ_API_КЛЮЧ'

// --- Точные координаты ---
const COORDS = [51.564177, 46.053676]; // [lat, lon]
const [LAT, LON] = COORDS;
const LONLAT = `${LON},${LAT}`;

// === ССЫЛКА «Открыть в Яндекс.Картах» — с точной меткой ===
const YANDEX_MAP_LINK =
  `https://yandex.ru/maps/?ll=${encodeURIComponent(LONLAT)}&z=17&pt=${encodeURIComponent(LONLAT)}`;

// === iframe виджет — точная красная метка pt (pm2rdm), без «whatshere» ===
const MAP_IFRAME_SRC =
  `https://yandex.ru/map-widget/v1/?ll=${encodeURIComponent(LONLAT)}` +
  `&z=17&l=map&pt=${encodeURIComponent(LONLAT)},pm2rdm`;

const Contacts = () => {
  const sectionRef = useRef(null);
  const [useIframe] = useState(!YANDEX_API_KEY); // без ключа — iframe

  return (
    <section className="vet__contacts section__padding" id="contacts" ref={sectionRef}>
      <header className="vet__contacts-heading">
        <h1 className="gradient__text">Контакты</h1>
      </header>

      <div className="vet__contacts-grid">
        <div className="contacts-card">
          <ul className="contacts-list">
            <li className="contacts-item">
              <RiPhoneLine aria-hidden className="contacts-ic" />
              <a href={`tel:+${PHONE_E164}`} className="contacts-link" title="Позвонить">
                {PHONE_HUM}
              </a>
            </li>
            <li className="contacts-item">
              <RiMailLine aria-hidden className="contacts-ic" />
              <a href={`mailto:${EMAIL}`} className="contacts-link" title="Написать на e-mail">
                {EMAIL}
              </a>
            </li>
            <li className="contacts-item">
              <FaWhatsapp aria-hidden className="contacts-ic" />
              <a href={WHATSAPP} className="contacts-link" target="_blank" rel="noopener noreferrer" title="Открыть WhatsApp">
                WhatsApp
              </a>
            </li>
            <li className="contacts-item">
              <RiTelegramLine aria-hidden className="contacts-ic" />
              <a href={TELEGRAM} className="contacts-link" target="_blank" rel="noopener noreferrer" title="Написать в Telegram">
                Telegram
              </a>
            </li>
            <li className="contacts-item">
              <RiMapPin2Line aria-hidden className="contacts-ic" />
              <a
                href={YANDEX_MAP_LINK}
                className="contacts-link"
                target="_blank"
                rel="noopener noreferrer"
                title="Открыть в Яндекс.Картах"
              >
                {ADDRESS}
              </a>
            </li>
          </ul>
        </div>

        <div className="contacts-map">
          {useIframe ? (
            <iframe
              title="Карта — ЧОП «ФИЛ»"
              src={MAP_IFRAME_SRC}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              frameBorder="0"
              style={{ width: '100%', height: '100%', border: 0 }}
            />
          ) : (
            <MapLazy
              center={COORDS}
              zoom={17}
              apiKey={YANDEX_API_KEY}
              className="yamap"
              fillParent
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Contacts;
