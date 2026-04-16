import React from 'react';
import './blog.css';
import Article from '../../components/article/Article';
import {
  blog01, blog02, blog03, blog04, blog05, blog06,
  blog01webp, blog02webp, blog03webp, blog04webp, blog05webp, blog06webp
} from './imports';

const Blog = () => {
  return (
    <div className="vet__blog section__padding" id="advantages">
      <div className="vet__blog-heading">
        <h1 className="gradient__text">Наши преимущества</h1>
      </div>

      <div className="vet__blog-container">
        <div className="vet__blog-container_group">
          {/* первой карточке даём повышенный приоритет загрузки */}
          <Article priority imgWebp={blog01webp} imgPng={blog01} title="Лицензия и законность" text="Работаем по лицензии, соблюдаем все требования" />
          <Article imgWebp={blog02webp} imgPng={blog02} title="Опыт и подготовка" text="Сотрудники с реальной практикой, тактической и медицинской подготовкой" />
          <Article imgWebp={blog03webp} imgPng={blog03} title="Только нужное" text="Индивидуальные планы охраны без лишних расходов" />
          <Article imgWebp={blog04webp} imgPng={blog04} title="Дискретность" text="Максимально незаметная работа и строгая конфиденциальность" />
          <Article imgWebp={blog05webp} imgPng={blog05} title="Всегда на связи" text="Дежурная смена и оперативный контакт 24/7" />
          <Article imgWebp={blog06webp} imgPng={blog06} title="Оперативность" text="Мы всегда находимся в состоянии готовности к выполнению своих обязанностей" />
        </div>
      </div>
    </div>
  );
}

export default Blog;
