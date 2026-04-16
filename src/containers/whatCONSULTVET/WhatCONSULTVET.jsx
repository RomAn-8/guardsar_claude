import React from 'react';
import './whatCONSULTVET.css';

import visualPng from '../../assets/cat.png';
import visualWebp from '../../assets/cat.webp';

const WhatCONSULTVET = () => {
  return (
    <div className="vet__whatconsultvet section__margin" id="about_us">
      <div className="vet__whatconsultvet-heading">
        <h1 className="gradient__text">
          О нашей компании ООО ЧОП «ФИЛ» — личная охрана, телохранители
        </h1>
      </div>

      <div className="vet__whatconsultvet-content">
        {/* Один левый столбец. Картинка внутри и обтекается текстом */}
        <div className="vet__whatconsultvet-content__list">
          <picture className="vet__wrap-image">
            <source srcSet={visualWebp} type="image/webp" />
            <img
              src={visualPng}
              alt="ЧОП «ФИЛЛ» — личная охрана и телохранители"
              width={294}
              height={640}
              loading="lazy"
              decoding="async"
            />
          </picture>

          <p className="vet__paragraph">
            ЧОП «ФИЛ» — профессиональная команда специалистов по личной охране, телохранителей.
            Мы работаем в Саратове и области, обеспечивая персональную защиту руководителей,
            предпринимателей, публичных персон и их семей. Наш подход — планирование рисков,
            внимательная профилактика и корректная работа «без шума и пыли».
          </p>

          <h3 className="vet__subheading">Чем мы помогаем</h3>
          <ul className="vet__list">
            <li>Персональная личная охрана и сопровождение 24/7: дом, офис, поездки, встречи и мероприятия.</li>
            <li>Телохранители скрытого или открытого формата — под вашу задачу и имидж.</li>
            <li>Транспортное и пешее сопровождение, планирование маршрутов и точек эвакуации.</li>
            <li>Оценка рисков, разработка маршрутов и регламентов безопасности.</li>
            <li>Охрана деловых и частных мероприятий, работа с пропускным режимом.</li>
            <li>Конфиденциальность, юридическая чистота и отчётность по договору.</li>
          </ul>

          <p className="vet__paragraph">
            Нужна защита или консультация по вашей ситуации? Позвоните — предложим несколько
            сценариев и оперативно подготовим персональный план безопасности:&nbsp;
            <a
              href="tel:+79675017775"
              aria-label="Позвонить в ЧОП ФИЛЛ"
              style={{ color: 'var(--h2-color)', textDecoration: 'none' }}
            >
              +7 (967) 501-77-75
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhatCONSULTVET;
