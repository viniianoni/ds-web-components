import { describe, expect, it } from 'vitest';
import { pageWindow } from '../../src/components/pagination';
import { meterLevel } from '../../src/components/feedback';
import { getTheme, setTheme } from '../../src/theme';

describe('pageWindow', () => {
  it('shows all pages when they fit', () => {
    expect(pageWindow(1, 5)).toEqual([1, 2, 3, 4, 5]);
  });
  it('collapses the end', () => {
    expect(pageWindow(1, 10)).toEqual([1, 2, 3, 4, 5, 'ellipsis', 10]);
  });
  it('collapses both sides around the current page', () => {
    expect(pageWindow(5, 10)).toEqual([1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]);
  });
  it('collapses the start', () => {
    expect(pageWindow(10, 10)).toEqual([1, 'ellipsis', 6, 7, 8, 9, 10]);
  });
  it('handles empty input', () => {
    expect(pageWindow(1, 0)).toEqual([]);
  });
});

describe('meterLevel', () => {
  const level = (value: number, extra = {}) => meterLevel({ min: 0, max: 100, value, ...extra });
  it('is high near the optimum', () => expect(level(90)).toBe('high'));
  it('is low far from a low optimum', () => expect(level(95, { low: 50, high: 80, optimum: 0 })).toBe('low'));
  it('is medium in between', () => expect(level(50)).toBe('medium'));
});

describe('setTheme / getTheme', () => {
  it('writes data attributes and reads them back', () => {
    const el = document.createElement('div');
    setTheme({ theme: 'dark', brand: 'violet', shape: 'pill', density: 'compact' }, el);
    expect(el.dataset.theme).toBe('dark');
    expect(getTheme(el)).toEqual({ theme: 'dark', brand: 'violet', shape: 'pill', density: 'compact' });
  });
  it('removes attributes when a lever is cleared', () => {
    const el = document.createElement('div');
    setTheme({ brand: 'blue' }, el);
    setTheme({ brand: undefined }, el);
    expect(el.hasAttribute('data-brand')).toBe(false);
  });
});
