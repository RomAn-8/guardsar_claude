import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet';

import './App.css';

import { CTA, Navbar } from './components';
import Topbar from './components/Topbar/Topbar';

// «верхние» секции — обычные импорты (нужны сразу)
import { Header, WhatCONSULTVET, Hitw, Footer } from './containers';

// Ленивые секции ниже фолда — из барреля ./containers
const Blog = lazy(() =>
  import('./containers').then(m => ({ default: m.Blog }))
);
const Reviews = lazy(() =>
  import('./containers').then(m => ({ default: m.Reviews }))
);
const Contacts = lazy(() =>
  import('./containers').then(m => ({ default: m.Contacts }))
);

const App = () => {
  return (
    <div className="App">
      <Helmet>
        <meta charSet="utf-8" />
        <title>ЧОП «ФИЛ» — личная охрана и телохранители в Саратове</title>
        <link rel="canonical" href="https://guardsar.ru/" />
        <meta
          name="description"
          content="Наша компания личной охраны и телохранителей ООО ЧОП «ФИЛ» ведёт приём заявок. Мы обеспечиваем персональное сопровождение, охрану встреч и мероприятий, оценку рисков и маршрутов, защиту дома и офиса и т.д."
        />

        {/* JSON-LD: LocalBusiness */}
        <script type="application/ld+json">{`
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://guardsar.ru/#business",
  "name": "ООО ЧОП «ФИЛ»",
  "alternateName": "ЧОП «ФИЛ»",
  "url": "https://guardsar.ru/",
  "image": "https://guardsar.ru/logo192.png",
  "logo": "https://guardsar.ru/logo192.png",
  "telephone": "+7-967-501-77-75",
  "email": "miskadog@mail.ru",
  "priceRange": "₽₽₽",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "ул. Шевыревская, 4А",
    "addressLocality": "Саратов",
    "addressCountry": "RU"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 51.571225,
    "longitude": 46.065695
  },
  "areaServed": "Саратов",
  "sameAs": [
    "https://t.me/FIL_ohrana",
    "https://wa.me/79675017775"
  ]
}
        `}</script>

        {/* JSON-LD: Service (личная охрана и телохранители) */}
        <script type="application/ld+json">{`
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://guardsar.ru/#service",
  "serviceType": "Личная охрана и телохранители",
  "provider": { "@id": "https://guardsar.ru/#business" },
  "areaServed": "Саратов",
  "availableChannel": {
    "@type": "ServiceChannel",
    "servicePhone": {
      "@type": "ContactPoint",
      "telephone": "+7-967-501-77-75",
      "contactType": "customer service",
      "areaServed": "RU",
      "availableLanguage": ["ru"]
    }
  }
}
        `}</script>

        {/* JSON-LD: Breadcrumbs (простые хлебные крошки для SPA-якорей) */}
        <script type="application/ld+json">{`
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Главная",
      "item": "https://guardsar.ru/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Наши преимущества",
      "item": "https://guardsar.ru/#advantages"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Контакты",
      "item": "https://guardsar.ru/#contacts"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Отзывы",
      "item": "https://guardsar.ru/#reviews"
    }
  ]
}
        `}</script>
      </Helmet>

      <div className="gradient__bg">
        <Topbar />
        <Navbar />
        <Header />
      </div>

      {/* О нас */}
      <section id="about_us">
        <WhatCONSULTVET />
      </section>

      {/* Услуги и цены */}
      <section id="prices">
        <Hitw />
      </section>

      {/* По желанию: CTA/Brand оставляем нелениво (лёгкие) */}
      <CTA />
      {/* <Brand /> */}

      {/* Ниже фолда — лениво подгружаем */}
      <Suspense fallback={null}>
        <section id="advantages">
          <Blog />
        </section>
      </Suspense>

      <Suspense fallback={null}>
        <section id="contacts">
          <Contacts />
        </section>
      </Suspense>

      <Suspense fallback={null}>
        <section id="reviews">
          <Reviews />
        </section>
      </Suspense>

      <Footer />
    </div>
  );
};

export default App;
