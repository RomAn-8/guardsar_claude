const { chromium } = require('C:/Users/RA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const path = require('path');
const fs = require('fs');

const BASE = 'http://localhost:3000';
const OUT  = path.join(__dirname, 'smoke-screenshots');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

const results = [];

function pass(id, msg) {
  results.push({ id, status: '✅ PASS', msg });
  console.log(`[PASS] ${id}: ${msg}`);
}
function fail(id, msg) {
  results.push({ id, status: '❌ FAIL', msg });
  console.error(`[FAIL] ${id}: ${msg}`);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page    = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  // ───────────────────────────────────────────────────────────
  // Шаг 0: открыть страницу
  // ───────────────────────────────────────────────────────────
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  // ───────────────────────────────────────────────────────────
  // Сценарий 1: главная страница открывается, виден главный заголовок
  // ───────────────────────────────────────────────────────────
  const h1Text = await page.evaluate(() => {
    // Ищем любой h1 или крупный заголовок в header/hero
    const el = document.querySelector('h1') ||
               document.querySelector('.vet__header-content h1') ||
               document.querySelector('[class*="header"] h1');
    return el ? el.innerText.trim() : null;
  });

  if (h1Text) {
    pass('S1', `Главный заголовок найден: «${h1Text.slice(0, 80)}»`);
  } else {
    fail('S1', 'h1 не найден на странице');
  }
  await page.screenshot({ path: path.join(OUT, 's1-hero.png'), fullPage: false });

  // ───────────────────────────────────────────────────────────
  // Сценарий 2: navbar — пункты меню
  // ───────────────────────────────────────────────────────────
  const MENU_ITEMS = ['О нас', 'Услуги и цены', 'Преимущества', 'Контакты', 'Отзывы'];
  const navbarEl   = await page.$('.vet__navbar');

  if (!navbarEl) {
    fail('S2', 'Элемент .vet__navbar не найден');
  } else {
    const found   = [];
    const missing = [];
    for (const item of MENU_ITEMS) {
      const exists = await page.evaluate((text) => {
        const links = [...document.querySelectorAll('.vet__navbar-links_container a')];
        return links.some(a => a.textContent.trim() === text);
      }, item);
      (exists ? found : missing).push(item);
    }
    if (missing.length === 0) {
      pass('S2', `Все пункты меню найдены: ${found.join(', ')}`);
    } else {
      fail('S2', `Отсутствуют: ${missing.join(', ')}`);
    }
  }
  await page.screenshot({ path: path.join(OUT, 's2-navbar.png'), fullPage: false,
    clip: { x: 0, y: 0, width: 1280, height: 80 } });

  // ───────────────────────────────────────────────────────────
  // Сценарий 3: кнопка «Позвонить» + телефонная ссылка
  // ───────────────────────────────────────────────────────────
  const phoneInfo = await page.evaluate(() => {
    const btn = document.querySelector('.vet__navbar-cons .btn-consult');
    if (!btn) return null;
    return { href: btn.getAttribute('href'), text: btn.textContent.trim() };
  });

  if (!phoneInfo) {
    fail('S3', 'Кнопка .btn-consult не найдена в .vet__navbar-cons');
  } else if (phoneInfo.href === 'tel:+79675017775') {
    pass('S3', `Кнопка «${phoneInfo.text}» найдена, href="${phoneInfo.href}"`);
  } else {
    fail('S3', `href не соответствует: "${phoneInfo.href}"`);
  }
  await page.screenshot({ path: path.join(OUT, 's3-phone-btn.png'), fullPage: false,
    clip: { x: 900, y: 0, width: 380, height: 80 } });

  // ───────────────────────────────────────────────────────────
  // Сценарий 4: секция «Услуги и цены» (#prices) — карточки услуг
  // ───────────────────────────────────────────────────────────
  await page.evaluate(() =>
    document.getElementById('prices')?.scrollIntoView({ behavior: 'instant' })
  );
  await page.waitForTimeout(600);

  const pricesInfo = await page.evaluate(() => {
    const section = document.getElementById('prices');
    if (!section) return { found: false };
    // Ищем карточки по распространённым паттернам: hitw__container, vet__hitw
    const cards = section.querySelectorAll(
      '[class*="hitw__container-feature"], [class*="hitw__feature"], ' +
      '[class*="feature__item"], [class*="hitw__container"] > *'
    );
    // fallback: любые article или li внутри секции
    const articles = section.querySelectorAll('article, li, [class*="card"]');
    return {
      found: true,
      sectionText: section.innerText.slice(0, 120).replace(/\n+/g, ' '),
      cardCount: cards.length || articles.length,
    };
  });

  if (!pricesInfo.found) {
    fail('S4', 'Секция #prices не найдена в DOM');
  } else if (pricesInfo.cardCount >= 1) {
    pass('S4', `Секция #prices отображается, найдено элементов: ${pricesInfo.cardCount}. Текст: «${pricesInfo.sectionText.slice(0, 60)}…»`);
  } else {
    fail('S4', `Секция #prices найдена, но карточки не обнаружены. Текст: «${pricesInfo.sectionText.slice(0, 60)}»`);
  }
  await page.screenshot({ path: path.join(OUT, 's4-prices.png') });

  // ───────────────────────────────────────────────────────────
  // Сценарий 5a: блок «Контакты» (#contacts)
  // ───────────────────────────────────────────────────────────
  await page.evaluate(() =>
    document.getElementById('contacts')?.scrollIntoView({ behavior: 'instant' })
  );
  await page.waitForTimeout(800);

  const contactsInfo = await page.evaluate(() => {
    const section = document.getElementById('contacts');
    if (!section) return { found: false };
    const text = section.innerText.trim();
    return { found: true, empty: text.length < 10, preview: text.slice(0, 120) };
  });

  if (!contactsInfo.found) {
    fail('S5a', 'Секция #contacts не найдена в DOM');
  } else if (contactsInfo.empty) {
    fail('S5a', 'Секция #contacts найдена, но пуста');
  } else {
    pass('S5a', `Секция #contacts отображается: «${contactsInfo.preview.slice(0, 80).replace(/\n+/g,' ')}…»`);
  }
  await page.screenshot({ path: path.join(OUT, 's5a-contacts.png') });

  // ───────────────────────────────────────────────────────────
  // Сценарий 5b: блок «Отзывы клиентов» (#reviews)
  // ───────────────────────────────────────────────────────────
  await page.evaluate(() =>
    document.getElementById('reviews')?.scrollIntoView({ behavior: 'instant' })
  );
  await page.waitForTimeout(800);

  const reviewsInfo = await page.evaluate(() => {
    const section = document.getElementById('reviews');
    if (!section) return { found: false };
    const text = section.innerText.trim();
    // Ищем карточки отзывов
    const cards = section.querySelectorAll(
      '[class*="review"], [class*="testimonial"], [class*="slick-slide"], article'
    );
    return {
      found: true,
      empty: text.length < 10,
      cardCount: cards.length,
      preview: text.slice(0, 120),
    };
  });

  if (!reviewsInfo.found) {
    fail('S5b', 'Секция #reviews не найдена в DOM');
  } else if (reviewsInfo.empty) {
    fail('S5b', 'Секция #reviews найдена, но пуста');
  } else {
    pass('S5b', `Секция #reviews отображается, карточек: ${reviewsInfo.cardCount}. «${reviewsInfo.preview.slice(0, 80).replace(/\n+/g,' ')}…»`);
  }
  await page.screenshot({ path: path.join(OUT, 's5b-reviews.png') });

  // ───────────────────────────────────────────────────────────
  // Финальный скриншот (full page)
  // ───────────────────────────────────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, 's0-fullpage.png'), fullPage: true });

  await browser.close();

  // ───────────────────────────────────────────────────────────
  // Итоговый отчёт
  // ───────────────────────────────────────────────────────────
  console.log('\n════════════════════════ SMOKE REPORT ════════════════════════');
  for (const r of results) {
    console.log(`${r.status}  [${r.id}]  ${r.msg}`);
  }
  const passed = results.filter(r => r.status.includes('PASS')).length;
  const failed = results.filter(r => r.status.includes('FAIL')).length;
  console.log(`\nИтого: ${passed} passed / ${failed} failed`);
  console.log(`Скриншоты сохранены: ${OUT}`);
  console.log('══════════════════════════════════════════════════════════════');

  process.exit(failed > 0 ? 1 : 0);
})();
