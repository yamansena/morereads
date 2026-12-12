import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

describe('Kitap detayı ekranı', () => {
  it('kapak, başlık, yazar, sayfa sayısı ve tarihi gösterir', async () => {
    await renderRouter('./app', { initialUrl: '/book/b08' });
    expect(await screen.findByTestId('book-detail-screen')).toBeOnTheScreen();
    expect(screen.getByRole('image', { name: 'Cover of Sefiller' })).toBeOnTheScreen();
    expect(screen.getByRole('header', { name: 'Sefiller' })).toBeOnTheScreen();
    expect(screen.getByText('by Victor Hugo')).toBeOnTheScreen();
    expect(screen.getByText('1,463 pages')).toBeOnTheScreen();
    expect(screen.getByText('Added on April 1, 2024')).toBeOnTheScreen();
  });

  it('durum değiştirilince seçim güncellenir', async () => {
    const user = userEvent.setup();
    await renderRouter('./app', { initialUrl: '/book/b08' });
    expect(await screen.findByRole('radio', { name: 'Reading' })).toBeChecked();
    await user.press(screen.getByRole('radio', { name: 'Read' }));
    expect(await screen.findByRole('radio', { name: 'Read', checked: true })).toBeOnTheScreen();
    expect(screen.getByRole('radio', { name: 'Reading' })).not.toBeChecked();
  });

  it('puan ve not kaydedilince onay mesajı gösterir', async () => {
    const user = userEvent.setup();
    await renderRouter('./app', { initialUrl: '/book/b08' });
    const save = await screen.findByRole('button', { name: 'Save rating and notes' });
    expect(save).toBeDisabled();
    await user.press(screen.getByRole('button', { name: 'Rate 4 stars' }));
    await user.type(screen.getByLabelText('Your notes'), ' Harika.');
    expect(save).toBeEnabled();
    await user.press(save);
    expect(await screen.findByText('Saved')).toBeOnTheScreen();
  });

  it('olmayan kitap için bulunamadı durumu gösterir', async () => {
    await renderRouter('./app', { initialUrl: '/book/yok' });
    expect(await screen.findByText('Book not found')).toBeOnTheScreen();
  });
});
