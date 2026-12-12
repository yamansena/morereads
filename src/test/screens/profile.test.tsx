import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

describe('Profil ekranı', () => {
  it('fotoğraf, ad, biyografi ve istatistikleri gösterir', async () => {
    await renderRouter('./app', { initialUrl: '/profile' });
    expect(await screen.findByTestId('profile-screen')).toBeOnTheScreen();
    expect(screen.getByRole('image', { name: 'Profile photo of Deniz Yılmaz' })).toBeOnTheScreen();
    expect(screen.getByText(/Klasikler, bilimkurgu/)).toBeOnTheScreen();
    expect(await screen.findByLabelText('Read: 10')).toBeOnTheScreen();
  });

  it('fotoğrafa dokununca düzenleme ekranı açılır', async () => {
    const user = userEvent.setup();
    const router = await renderRouter('./app', { initialUrl: '/profile' });
    await user.press(await screen.findByRole('button', { name: 'Edit profile photo' }));
    expect(await screen.findByTestId('edit-photo-screen')).toBeOnTheScreen();
    expect(router.getPathname()).toBe('/profile/edit-photo');
  });

  it('ayarlar butonu ayarlar ekranını açar', async () => {
    const user = userEvent.setup();
    await renderRouter('./app', { initialUrl: '/profile' });
    await user.press(await screen.findByRole('button', { name: 'Open settings' }));
    expect(await screen.findByTestId('settings-screen')).toBeOnTheScreen();
  });
});
