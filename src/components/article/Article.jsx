import React from 'react';
import './article.css';

/**
 * Article – карточка преимущества/статьи.
 *
 * Props:
 * - imgWebp:  string | undefined  — webp-версия изображения
 * - imgPng:   string | undefined  — png/jpg-версия изображения (или основная)
 * - imgUrl:   string | undefined  — совместимый алиас для imgPng
 * - title:    string              — заголовок
 * - text:     string              — описание
 * - priority: boolean             — если true, грузим картинку с высоким приоритетом (для первой карточки)
 */
const Article = ({ imgWebp, imgPng, imgUrl, title, text, priority = false }) => {
  const fallback = imgPng || imgUrl; // совместимость со старым пропом
  const loading = priority ? 'eager' : 'lazy';

  return (
    <div className="vet__blog-container_article" role="article">
      <div className="vet__blog-container_article-image">
        <picture>
          {imgWebp ? <source srcSet={imgWebp} type="image/webp" /> : null}
          <img
            src={fallback}
            alt={title}
            width={640}
            height={420}
            loading={loading}
            decoding="async"
            fetchpriority={priority ? 'high' : 'low'}
            draggable="false"
            referrerPolicy="no-referrer-when-downgrade"
            // Подсказываем браузеру ожидаемые размеры (адаптируй под свою сетку, если нужно)
            sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
        </picture>
      </div>

      <div className="vet__blog-container_article-content">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default Article;
