import { formatDate, formatNumber } from './format';

describe('formatNumber', () => {
  it('Türkçede binlik ayırıcı nokta', () => {
    expect(formatNumber(1234, 'tr')).toBe('1.234');
  });
  it('İngilizcede binlik ayırıcı virgül', () => {
    expect(formatNumber(1234, 'en')).toBe('1,234');
  });
});

describe('formatDate', () => {
  it('Türkçe ay adlarını kullanır', () => {
    expect(formatDate('2024-03-05T00:00:00.000Z', 'tr')).toBe('5 Mart 2024');
  });
  it('İngilizce biçimi kullanır', () => {
    expect(formatDate('2024-03-05T00:00:00.000Z', 'en')).toBe('March 5, 2024');
  });
});
