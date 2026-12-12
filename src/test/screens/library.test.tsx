import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';
import { MockBookRepository } from '@/services/api/mock';

afterEach(() => jest.restoreAllMocks());

async function openLibrary() {
  const result = await renderRouter('./app', { initialUrl: '/library' });
  await screen.findByTestId('library-screen');
  return result;
}

describe('Kütüphane ekranı', () => {
  it('açılışta Okunacaklar sekmesini ve o durumdaki kitapları gösterir', async () => {
    await openLibrary();
    expect(screen.getByRole('tab', { name: 'To read' })).toBeSelected();
    expect(await screen.findByText('Kuyucaklı Yusuf')).toBeOnTheScreen();
    // Okundu durumundaki kitap bu sekmede görünmez.
    expect(screen.queryByText('Çalıkuşu')).not.toBeOnTheScreen();
  });

  it('sekme değişince yalnızca o durumdaki kitaplar listelenir', async () => {
    const user = userEvent.setup();
    await openLibrary();
    await user.press(screen.getByRole('tab', { name: 'Read' }));
    expect(await screen.findByText('Çalıkuşu')).toBeOnTheScreen();
    expect(screen.queryByText('Kuyucaklı Yusuf')).not.toBeOnTheScreen();
  });

  it('Türkçe karakter duyarsız arar', async () => {
    const user = userEvent.setup();
    await openLibrary();
    await user.press(screen.getByRole('tab', { name: 'Read' }));
    await user.type(screen.getByLabelText('Search books'), 'calikusu');
    expect(await screen.findByText('Çalıkuşu')).toBeOnTheScreen();
    expect(screen.queryByText('1984')).not.toBeOnTheScreen();
  });

  it('aramada sonuç yoksa aramaya özel boş durum gösterir ve temizlenebilir', async () => {
    const user = userEvent.setup();
    await openLibrary();
    await user.type(screen.getByLabelText('Search books'), 'zzz');
    expect(await screen.findByText('No results for “zzz”')).toBeOnTheScreen();
    await user.press(screen.getByRole('button', { name: 'Clear search' }));
    expect(await screen.findByText('Kuyucaklı Yusuf')).toBeOnTheScreen();
  });

  it('kütüphane boşken sekmeye özel boş durum gösterir', async () => {
    jest.spyOn(MockBookRepository.prototype, 'list').mockResolvedValue([]);
    await openLibrary();
    expect(await screen.findByText('Nothing on your list yet')).toBeOnTheScreen();
  });

  it('yükleme hatasında tekrar dene butonu gösterir', async () => {
    jest.spyOn(MockBookRepository.prototype, 'list').mockRejectedValue(new Error('network'));
    await openLibrary();
    expect(await screen.findByText('Something went wrong')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeOnTheScreen();
  });

  it('kitaba dokununca detay ekranına gider', async () => {
    const user = userEvent.setup();
    const router = await openLibrary();
    await user.press(await screen.findByRole('button', { name: 'Open Kuyucaklı Yusuf by Sabahattin Ali' }));
    expect(await screen.findByTestId('book-detail-screen')).toBeOnTheScreen();
    expect(router.getPathname()).toBe('/book/b23');
  });
});
