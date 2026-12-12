import { normalizeSearch } from './normalizeSearch';

describe('normalizeSearch', () => {
  it('Türkçe büyük harfleri doğru küçültür', () => {
    expect(normalizeSearch('İSTANBUL')).toBe('istanbul');
    expect(normalizeSearch('ISTANBUL')).toBe('istanbul');
  });
  it('Türkçe karakterleri sadeleştirir', () => {
    expect(normalizeSearch('Çalıkuşu')).toBe(normalizeSearch('calikusu'));
    expect(normalizeSearch('Gülşen Öğüt')).toBe('gulsen ogut');
  });
  it('baştaki ve sondaki boşlukları atar', () => {
    expect(normalizeSearch('  Orwell ')).toBe('orwell');
  });
});
