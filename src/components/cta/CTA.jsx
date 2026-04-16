import React from 'react';
import './cta.css';
import tg from '../../assets/tg.png';
import tgWebp from '../../assets/tg.webp';

const TELEGRAM_WEB = 'https://t.me/FIL_ohrana';

const CTA = () => {
  const openTelegram = (e) => {
    e.preventDefault();
    window.open(TELEGRAM_WEB, '_blank', 'noopener,noreferrer'); // только новая вкладка
    // Если нужно в этой же вкладке: window.location.href = TELEGRAM_WEB;
  };

  return (
    <div className="vet__cta">
      <div className="vet__cta-content">
        <p>Более подробная информация по телефону</p>
        <h3>
          Остались вопросы по нашей работе? Напишите нам в{' '}
          <a
            href={TELEGRAM_WEB}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Открыть Telegram"
            title="Написать в Telegram"
          >
            <picture>
              <source srcSet={tgWebp} type="image/webp" />
              <img src={tg} alt="Telegram" loading="lazy" />
            </picture>
            {' '}Telegram
          </a>
        </h3>
      </div>

      <div className="vet__cta-btn">
        <button
          type="button"
          className="vet__cta-btnEl"
          onClick={openTelegram}
          aria-label="Написать в Telegram"
          title="Написать в Telegram"
        >
          Написать
        </button>
      </div>
    </div>
  );
};

export default CTA;
