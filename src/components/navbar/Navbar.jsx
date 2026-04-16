import React, { useState } from 'react';
import { RiMenu3Line, RiCloseLine, RiPhoneLine } from 'react-icons/ri';
import logo from '../../assets/logo.svg';
import './navbar.css';

const Menu = () => (
  <>
    <p><a href="#about_us">О нас</a></p>
    <p><a href="#prices">Услуги и цены</a></p>
    <p><a href="#advantages">Преимущества</a></p>
    <p><a href="#contacts">Контакты</a></p>   {/* было #testimonials */}
    <p><a href="#reviews">Отзывы</a></p>      {/* было #testimonials */}
  </>
);

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <div className="vet__navbar">
      <div className="vet__navbar-links">
        <div className="vet__navbar-links_logo">
          <a href="#home"><img src={logo} alt="logo" /></a>
        </div>

        {/* Кликабельный бренд-блок (виден и на мобильных) */}
        <a href="#home" className="vet__navbar-brand brand-link" aria-label="На главную">
          <span className="brand__title">ЧОП «ФИЛ»</span>
          <span className="brand__subtitle">Личная охрана</span>
        </a>

        <div className="vet__navbar-links_container">
          <Menu />
        </div>
      </div>

      {/* Десктоп: ссылка-телефон вместо кнопки */}
      <div className="vet__navbar-cons">
        <a
          href="tel:+79675017775"
          className="btn-consult"
          aria-label="Позвонить +7 (967) 501-77-75"
          title="Позвонить"
        >
          <span className="btn-title">Позвонить</span>
          <RiPhoneLine className="phone-icon" aria-hidden="true" />
        </a>
      </div>

      {/* Мобильное меню */}
      <div className="vet__navbar-menu">
        {toggleMenu
          ? <RiCloseLine color="#fff" size={27} onClick={() => setToggleMenu(false)} />
          : <RiMenu3Line  color="#fff" size={27} onClick={() => setToggleMenu(true)} />
        }

        {toggleMenu && (
          <div className="vet__navbar-menu_container scale-up-center">
            <div
              className="vet__navbar-menu_container-links"
              onClick={() => setToggleMenu(false)}
            >
              <Menu />
            </div>

            <div className="vet__navbar-menu_container-links-cons">
              <a
                href="tel:+79675017775"
                className="btn-consult"
                aria-label="Позвонить +7 (967) 501-77-75"
                title="Позвонить"
                onClick={() => setToggleMenu(false)}
              >
                <span className="btn-title">Позвонить</span>
                <RiPhoneLine className="phone-icon" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
