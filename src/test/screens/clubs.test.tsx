import { renderRouter, screen } from 'expo-router/testing-library';

describe('Kulüpler ekranı', () => {
  it('iskelet ve boş durum metnini gösterir', async () => {
    await renderRouter('./app', { initialUrl: '/clubs' });
    expect(await screen.findByTestId('clubs-screen')).toBeOnTheScreen();
    expect(screen.getByText('Clubs are coming soon')).toBeOnTheScreen();
  });
});
