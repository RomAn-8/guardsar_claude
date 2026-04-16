import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from './Navbar';

// CRA автоматически транформирует SVG → возвращает имя файла строкой,
// поэтому отдельный mock не нужен.

describe('Navbar — рендер и содержимое', () => {
  it('рендерится без ошибок', () => {
    render(<Navbar />);
  });

  it('логотип имеет alt="logo"', () => {
    render(<Navbar />);
    expect(screen.getByAltText('logo')).toBeInTheDocument();
  });

  it('ссылка на логотип ведёт на #home', () => {
    render(<Navbar />);
    // <a href="#home"><img alt="logo" /></a>
    const logoImg = screen.getByAltText('logo');
    expect(logoImg.closest('a')).toHaveAttribute('href', '#home');
  });

  it('бренд-ссылка ведёт на #home', () => {
    render(<Navbar />);
    const brandLink = screen.getByRole('link', { name: /На главную/i });
    expect(brandLink).toHaveAttribute('href', '#home');
  });
});

describe('Navbar — пункты меню', () => {
  it('пункт «О нас» ссылается на #about_us', () => {
    render(<Navbar />);
    const links = screen.getAllByRole('link', { name: 'О нас' });
    expect(links[0]).toHaveAttribute('href', '#about_us');
  });

  it('пункт «Услуги и цены» ссылается на #prices', () => {
    render(<Navbar />);
    const links = screen.getAllByRole('link', { name: 'Услуги и цены' });
    expect(links[0]).toHaveAttribute('href', '#prices');
  });

  it('пункт «Преимущества» ссылается на #advantages', () => {
    render(<Navbar />);
    const links = screen.getAllByRole('link', { name: 'Преимущества' });
    expect(links[0]).toHaveAttribute('href', '#advantages');
  });

  it('пункт «Контакты» ссылается на #contacts', () => {
    render(<Navbar />);
    const links = screen.getAllByRole('link', { name: 'Контакты' });
    expect(links[0]).toHaveAttribute('href', '#contacts');
  });

  it('пункт «Отзывы» ссылается на #reviews', () => {
    render(<Navbar />);
    const links = screen.getAllByRole('link', { name: 'Отзывы' });
    expect(links[0]).toHaveAttribute('href', '#reviews');
  });
});

describe('Navbar — телефонная ссылка', () => {
  it('десктопная кнопка «Позвонить» ведёт на tel:+79675017775', () => {
    render(<Navbar />);
    const phoneLinks = screen.getAllByRole('link', { name: /Позвонить/i });
    expect(phoneLinks[0]).toHaveAttribute('href', 'tel:+79675017775');
  });
});

describe('Navbar — мобильное меню', () => {
  it('мобильное меню изначально закрыто', () => {
    const { container } = render(<Navbar />);
    expect(container.querySelector('.vet__navbar-menu_container')).toBeNull();
  });

  it('клик по гамбургер-иконке открывает мобильное меню', () => {
    const { container } = render(<Navbar />);
    const burgerIcon = container.querySelector('.vet__navbar-menu svg');
    fireEvent.click(burgerIcon);
    expect(container.querySelector('.vet__navbar-menu_container')).toBeInTheDocument();
  });

  it('клик по иконке закрытия скрывает мобильное меню', () => {
    const { container } = render(<Navbar />);

    // Открыть
    const burgerIcon = container.querySelector('.vet__navbar-menu svg');
    fireEvent.click(burgerIcon);
    expect(container.querySelector('.vet__navbar-menu_container')).toBeInTheDocument();

    // Закрыть
    const closeIcon = container.querySelector('.vet__navbar-menu svg');
    fireEvent.click(closeIcon);
    expect(container.querySelector('.vet__navbar-menu_container')).toBeNull();
  });

  it('клик по контейнеру ссылок в мобильном меню закрывает меню', () => {
    const { container } = render(<Navbar />);

    // Открыть
    fireEvent.click(container.querySelector('.vet__navbar-menu svg'));

    // Кликнуть по контейнеру пунктов (onClick={() => setToggleMenu(false)})
    const linksContainer = container.querySelector('.vet__navbar-menu_container-links');
    fireEvent.click(linksContainer);

    expect(container.querySelector('.vet__navbar-menu_container')).toBeNull();
  });

  it('в открытом мобильном меню присутствует телефонная ссылка', () => {
    const { container } = render(<Navbar />);
    fireEvent.click(container.querySelector('.vet__navbar-menu svg'));

    const mobilePhoneLink = container.querySelector(
      '.vet__navbar-menu_container-links-cons a'
    );
    expect(mobilePhoneLink).toHaveAttribute('href', 'tel:+79675017775');
  });
});
