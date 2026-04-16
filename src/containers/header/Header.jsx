import React from 'react';
import { RiPhoneLine } from 'react-icons/ri';
import './header.css';

import peopleWebp from '../../assets/people.webp';
import people from '../../assets/people.png';
import people2xWebp from '../../assets/people.webp';   // добавь файл 2x
import people2x from '../../assets/people.png';         // добавь файл 2x

import dog from '../../assets/dog.png';
import dogWebp from '../../assets/dog.webp';

const Header = () => {
  return (
    <div className="vet__header section__padding">
      <div className="vet__header-content">
        <h1 className="gradient__text">Личная охрана, телохранители в Саратове</h1>

        <p>
          Наша компания личной охраны и телохранителей ООО ЧОП «ФИЛ» ведёт приём заявок.
          Мы обеспечиваем персональное сопровождение, охрану встреч и мероприятий, оценку рисков
          и маршрутов, защиту дома и офиса и т.д.
        </p>

        <div className="vet__header-content__input">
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

        <div className="vet__header-content__people">
          <picture>
            <source
              srcSet={`${peopleWebp} 1x, ${people2xWebp} 2x`}
              type="image/webp"
            />
            <img
              src={people}
              srcSet={`${people} 1x, ${people2x} 2x`}
              width={182}       // под фактический рендер, из отчёта PSI
              height={39}
              loading="lazy"
              decoding="async"
              alt=""            // декоративная полоска — убираем дублирующий alt
            />
          </picture>
          <p>320 человек уже получили консультацию у нас в течение месяца</p>
        </div>
      </div>

      <div className="vet__header-image">
        <picture>
          <source srcSet={dogWebp} type="image/webp" />
          <img
            src={dog}
            width={940}
            height={560}
            loading="lazy"          // картинка не LCP — не мешаем рендеру текста
            fetchpriority="low"
            decoding="async"
            alt="Сотрудник охраны с собакой"
          />
        </picture>
      </div>
    </div>
  );
};

export default Header;
