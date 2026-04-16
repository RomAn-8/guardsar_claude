import React from 'react';
import { render, act } from '@testing-library/react';
import App from '../App';

// Мокаем все дочерние компоненты, чтобы не тащить их зависимости
jest.mock('../containers', () => ({
  Header:         () => <div data-testid="Header">Header</div>,
  WhatCONSULTVET: () => <div data-testid="WhatCONSULTVET">WhatCONSULTVET</div>,
  Hitw:           () => <div data-testid="Hitw">Hitw</div>,
  Blog:           () => <div data-testid="Blog">Blog</div>,
  Reviews:        () => <div data-testid="Reviews">Reviews</div>,
  Contacts:       () => <div data-testid="Contacts">Contacts</div>,
  Footer:         () => <div data-testid="Footer">Footer</div>,
}));

jest.mock('../components', () => ({
  CTA:     () => <div data-testid="CTA">CTA</div>,
  Navbar:  () => <nav data-testid="Navbar">Navbar</nav>,
  Article: () => <div data-testid="Article">Article</div>,
}));

jest.mock('../components/Topbar/Topbar', () => () => <div data-testid="Topbar">Topbar</div>);

// react-helmet пишет в <head>, в jsdom работает без дополнительных настроек
// (предупреждение о StrictMode — допустимо)

describe('App', () => {
  // Рендер оборачиваем в act, чтобы React.lazy() успел разрешить промисы
  const renderApp = async () => {
    let container;
    await act(async () => {
      ({ container } = render(<App />));
    });
    return container;
  };

  it('рендерится без ошибок', async () => {
    await renderApp();
  });

  it('содержит якорную секцию #about_us', async () => {
    const container = await renderApp();
    expect(container.querySelector('#about_us')).toBeInTheDocument();
  });

  it('содержит якорную секцию #prices', async () => {
    const container = await renderApp();
    expect(container.querySelector('#prices')).toBeInTheDocument();
  });

  it('содержит якорную секцию #advantages (lazy)', async () => {
    const container = await renderApp();
    expect(container.querySelector('#advantages')).toBeInTheDocument();
  });

  it('содержит якорную секцию #contacts (lazy)', async () => {
    const container = await renderApp();
    expect(container.querySelector('#contacts')).toBeInTheDocument();
  });

  it('содержит якорную секцию #reviews (lazy)', async () => {
    const container = await renderApp();
    expect(container.querySelector('#reviews')).toBeInTheDocument();
  });

  it('рендерит Navbar', async () => {
    const container = await renderApp();
    expect(container.querySelector('[data-testid="Navbar"]')).toBeInTheDocument();
  });

  it('рендерит Footer', async () => {
    const container = await renderApp();
    expect(container.querySelector('[data-testid="Footer"]')).toBeInTheDocument();
  });
});
