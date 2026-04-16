import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './reviews.css';
import {
  reviews01, reviews02, reviews03, reviews04, reviews05, reviews06,
  reviews01webp, reviews02webp, reviews03webp, reviews04webp, reviews05webp, reviews06webp
} from './imports';

const reviewsData = [
  {
    imageWebp: reviews01webp,
    image: reviews01,
    title: 'Марина Л.',
    text: 'Заказывали телохранителя на частный приём. Охранник корректно фильтровал гостей и быстро реагировал на спорные ситуации — спокойно, без лишнего шума. Гости чувствовали безопасность и уважительное отношение. 🛡️'
  },
  {
    imageWebp: reviews02webp,
    image: reviews02,
    title: 'Андрей К.',
    text: 'Нужно было сопровождение до банка и обратно. Маршрут и парковка проработаны заранее, без суеты и показной «жёсткости». Всё прошло тихо и надёжно — именно то, что требовалось. ✅'
  },
  {
    imageWebp: reviews03webp,
    image: reviews03,
    title: 'Ирина Л.',
    text: 'Брала услугу водитель-охранник на неделю. Встреча в аэропорту, помощь с багажом, контроль подъездов к офисам — быстро и по делу. Чёткий тайминг, незаметная работа, без лишних разговоров. ⏱️'
  },
  {
    imageWebp: reviews04webp,
    image: reviews04,
    title: 'Регина П.',
    text: 'Поздним вечером потребовалось сопровождение до дома. Приехали быстро, проводили до квартиры и дождались, пока закрою дверь. Тактичные, внимательные — спасибо! 🙏'
  },
  {
    imageWebp: reviews05webp,
    image: reviews05,
    title: 'Виктория Р.',
    text: 'Телохранитель на день для деловых встреч. Оценка окружения, альтернативные выходы, продуманные перемещения. Никакой показухи, но контроль ощущается всегда. Отличная дисциплина. 👍'
  },
  {
    imageWebp: reviews06webp,
    image: reviews06,
    title: 'Олег М.',
    text: 'Нужна была персональная охрана ребёнка на время школы и секций. Сотрудник пунктуальный и тактичный, быстро нашёл общий язык. Постоянная связь с родителями и отчётность — спокойно на душе. 👨‍👩‍👧'
  },
];

const Reviews = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 450,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      { breakpoint: 1000, settings: { slidesToShow: 2, slidesToScroll: 2 } },
      { breakpoint: 650,  settings: { slidesToShow: 1, slidesToScroll: 1 } },
      { breakpoint: 480,  settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <section className="vet__reviews section__padding" id="reviews">
      <div className="vet__reviews-heading">
        <h1 className="gradient__text">Отзывы клиентов</h1>
      </div>

      <Slider {...settings}>
        {reviewsData.map((d) => (
          <div key={d.title} className="vet__reviews-container">
            <div className="vet__reviews-container_reviews-image" aria-hidden="true">
              <picture>
                <source srcSet={d.imageWebp} type="image/webp" />
                <img
                  src={d.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  fetchpriority="low"
                  draggable="false"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </picture>
            </div>

            <div className="vet__reviews-container_reviews-content">
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Reviews;
