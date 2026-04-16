import React from 'react';
import './footer.css';
import vetLogo from '../../assets/logo.svg';
import ScrollToTop from "react-scroll-to-top";

const PHONE_E164 = '79675017775';
const PHONE_HUM  = '+7 (967) 501-77-75';
const EMAIL      = 'miskadog@mail.ru';
const ADDRESS    = 'г. Саратов, Волжский р-н, ПГК Волгарь-2';
const TG_LINK    = 'https://t.me/FIL_ohrana';
const WA_LINK    = `https://wa.me/${PHONE_E164}`;

// точные координаты
const LAT = 51.564177;
const LON = 46.053676;

// ссылка на Яндекс.Карты: центр и метка в этих координатах
// (если захочешь «красную» метку — добавь ,pm2rdm к pt)
const YMAP_LINK  = `https://yandex.ru/maps/?ll=${encodeURIComponent(`${LON},${LAT}`)}&z=17&pt=${encodeURIComponent(`${LON},${LAT}`)}`;

const Footer = () => {
  const handleTopClick = (e) => {
    e.preventDefault();
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    catch { window.scrollTo(0, 0); }
  };

  return (
    <div className="vet__footer section section__padding">
      <ScrollToTop smooth top="1000" width="20" viewBox="0 0 256 225" className="ScrollToTop" />

      <div className="vet__footer-heading">
        <h1 className="gradient__text">Личная охрана, телохранители в Саратове</h1>
      </div>

      <div className="vet__footer-btn">
        <p><a href={`tel:+${PHONE_E164}`} className="footer-call-link">Позвонить</a></p>
      </div>

      <div className="vet__footer-links">
        <div className="vet__footer-links_logo">
          <div className="footer-brand-row">
            <a href="#home" className="footer-logo-link" aria-label="На верх страницы" onClick={handleTopClick}>
              <img className="footer-logo" src={vetLogo} alt="logo" />
            </a>
            <div className="footer-brand">
              <a href="#home" className="footer-brand__title-link" aria-label="ЧОП «ФИЛ» — на верх страницы" onClick={handleTopClick}>
                <span className="footer-brand__title">ЧОП «ФИЛ»</span>
              </a>
            </div>
          </div>
          <p className="footer-slogan">Личная охрана и телохранители Саратов</p>
        </div>

        <div className="vet__footer-links_div">
          <h4>Ссылки</h4>
          <p><a href="#about_us">О нас</a></p>
          <p><a href="#prices">Услуги и цены</a></p>
          <p><a href="#advantages">Преимущества</a></p>
          <p><a href="#reviews">Отзывы</a></p>
          <p><a href="#contacts">Контакты</a></p>
        </div>

        <div className="vet__footer-links_div">
          <h4>Соц.сети</h4>
          <p><a href={TG_LINK} target="_blank" rel="noopener noreferrer">Telegram</a></p>
          <p><a href={WA_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
        </div>

        <div className="vet__footer-links_div">
          <h4>Контакты</h4>
          <p><a href={YMAP_LINK} target="_blank" rel="noopener noreferrer">{ADDRESS}</a></p>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><a href={`tel:+${PHONE_E164}`}>{PHONE_HUM}</a></p>
        </div>
      </div>

      {/* Новая строка с политикой */}
      <div className="vet__footer-legal">
        <a className="footer-legal__link" href="/privacy.html">Политика конфиденциальности</a>
      </div>

      <div className="vet__footer-copyright">
        <p>Создатель сайта Roman A. e-mail <a href="mailto:judo.08@inbox.ru">judo.08@inbox.ru</a></p>
      </div>
    </div>
  );
};

export default Footer;
