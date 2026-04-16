import { enableAntiCopy } from '../antiCopy';

describe('enableAntiCopy', () => {
  beforeAll(() => {
    enableAntiCopy();
  });

  // ── базовый экспорт ──────────────────────────────────────────────────────

  it('экспортируется как функция', () => {
    expect(typeof enableAntiCopy).toBe('function');
  });

  // ── contextmenu ──────────────────────────────────────────────────────────

  it('contextmenu блокируется на обычном элементе (div)', () => {
    const div = document.createElement('div');
    document.body.appendChild(div);
    const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    div.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    document.body.removeChild(div);
  });

  it('contextmenu не блокируется на <input>', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    input.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    document.body.removeChild(input);
  });

  it('contextmenu не блокируется на <textarea>', () => {
    const ta = document.createElement('textarea');
    document.body.appendChild(ta);
    const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    ta.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    document.body.removeChild(ta);
  });

  // ── selectstart ──────────────────────────────────────────────────────────

  it('selectstart блокируется на обычном элементе (p)', () => {
    const p = document.createElement('p');
    document.body.appendChild(p);
    const event = new Event('selectstart', { bubbles: true, cancelable: true });
    p.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    document.body.removeChild(p);
  });

  it('selectstart не блокируется на <input>', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const event = new Event('selectstart', { bubbles: true, cancelable: true });
    input.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    document.body.removeChild(input);
  });

  // ── keydown (Ctrl/Cmd + C/S/U/P) ────────────────────────────────────────

  it.each(['c', 's', 'u', 'p'])('Ctrl+%s блокируется вне полей ввода', (key) => {
    const event = new KeyboardEvent('keydown', {
      key,
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });

  it('Ctrl+C не блокируется внутри <input>', () => {
    const input = document.createElement('input');
    document.body.appendChild(input);
    const event = new KeyboardEvent('keydown', {
      key: 'c',
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    document.body.removeChild(input);
  });

  it('обычные клавиши не блокируются (например, стрелка вправо)', () => {
    const event = new KeyboardEvent('keydown', {
      key: 'ArrowRight',
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  // ── dragstart ────────────────────────────────────────────────────────────

  it('dragstart блокируется на <img>', () => {
    const img = document.createElement('img');
    document.body.appendChild(img);
    const event = new Event('dragstart', { bubbles: true, cancelable: true });
    img.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    document.body.removeChild(img);
  });

  it('dragstart не блокируется на <div>', () => {
    const div = document.createElement('div');
    document.body.appendChild(div);
    const event = new Event('dragstart', { bubbles: true, cancelable: true });
    div.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    document.body.removeChild(div);
  });
});
