import React from 'react';
import './hitw.css';
import { RiPhoneLine } from 'react-icons/ri';

const FEATURES = [
  'Услуга личная охрана Саратов',
  'Услуга водителя-охранника  Саратов',
  'Услуга телохранителя Саратов',
];

const PLANS = [
  { id: 'hour',  title: 'Телохранитель на час',    features: FEATURES },
  { id: 'day',   title: 'Телохранитель на день',   features: FEATURES },
  { id: 'week',  title: 'Телохранитель на неделю', features: FEATURES },
  { id: 'month', title: 'Телохранитель на месяц',  features: FEATURES },
];

const PHONE_E164 = '79675017775';

const Hitw = () => {
  return (
    <section className="vet__hitw section__padding" id="prices">
      <header className="vet__hitw-heading">
        <h1 className="gradient__text">Услуги и цены</h1>
      </header>

      <div className="vet__hitw-container">
        <div className="vet__price-grid">
          {PLANS.map((p) => (
            <article key={p.id} className="price-card" aria-labelledby={`${p.id}-title`}>
              <div className="price-card__head">
                <h3 id={`${p.id}-title`} className="price-card__title">{p.title}</h3>
              </div>

              <ul className="price-card__list">
                {p.features.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>

              <a
                className="btn-consult vet__price-btn"
                href={`tel:+${PHONE_E164}`}
                aria-label={`Заказать: ${p.title}`}
              >
                <RiPhoneLine className="phone-icon" aria-hidden />
                Заказать
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hitw;
