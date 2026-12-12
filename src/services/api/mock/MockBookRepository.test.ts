import { MOCK_BOOKS } from '@/data/mocks/books';
import { ServiceError } from '../types';
import { MockBookRepository } from './MockBookRepository';

describe('MockBookRepository', () => {
  it('en az 20 kitapla gelir ve kimlikler benzersizdir', async () => {
    const books = await new MockBookRepository().list();
    expect(books.length).toBeGreaterThanOrEqual(20);
    expect(new Set(books.map((b) => b.id)).size).toBe(books.length);
  });

  it('her durumdan en az bir kitap vardır', () => {
    for (const status of ['toRead', 'reading', 'read'] as const) {
      expect(MOCK_BOOKS.some((b) => b.status === status)).toBe(true);
    }
  });

  it('duruma göre filtreler', async () => {
    const reading = await new MockBookRepository().list({ status: 'reading' });
    expect(reading.length).toBeGreaterThan(0);
    expect(reading.every((b) => b.status === 'reading')).toBe(true);
  });

  it('başlıkta ve yazarda Türkçe karakter duyarsız arar', async () => {
    const repo = new MockBookRepository();
    expect((await repo.list({ search: 'calikusu' })).map((b) => b.title)).toEqual(['Çalıkuşu']);
    expect((await repo.list({ search: 'TANPINAR' })).length).toBe(2);
    expect((await repo.list({ search: 'İNCE' })).map((b) => b.title)).toEqual(['İnce Memed']);
  });

  it('en son eklenen kitabı önce döndürür', async () => {
    const books = await new MockBookRepository().list();
    expect(books[0]?.id).toBe('b24');
  });

  it('durum değişikliği sonraki sorgulara yansır', async () => {
    const repo = new MockBookRepository();
    await repo.updateStatus('b04', 'reading');
    expect((await repo.getById('b04'))?.status).toBe('reading');
    expect((await repo.list({ status: 'toRead' })).some((b) => b.id === 'b04')).toBe(false);
  });

  it('puan ve notu kaydeder', async () => {
    const repo = new MockBookRepository();
    const updated = await repo.saveReview('b04', { rating: 4, note: 'Güzel' });
    expect(updated).toMatchObject({ rating: 4, note: 'Güzel' });
  });

  it('1–5 dışındaki puanları reddeder', async () => {
    const repo = new MockBookRepository();
    await expect(repo.saveReview('b04', { rating: 6, note: '' })).rejects.toBeInstanceOf(ServiceError);
    await expect(repo.saveReview('b04', { rating: 0, note: '' })).rejects.toBeInstanceOf(ServiceError);
    await expect(repo.saveReview('b04', { rating: 2.5, note: '' })).rejects.toBeInstanceOf(ServiceError);
  });

  it('olmayan kitap için getById null, güncelleme not_found döner', async () => {
    const repo = new MockBookRepository();
    expect(await repo.getById('yok')).toBeNull();
    await expect(repo.updateStatus('yok', 'read')).rejects.toMatchObject({ code: 'not_found' });
  });

  it('bir örnekteki değişiklik paylaşılan mock veriyi bozmaz', async () => {
    await new MockBookRepository().updateStatus('b01', 'toRead');
    expect((await new MockBookRepository().getById('b01'))?.status).toBe('read');
  });
});
