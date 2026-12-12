import { StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { renderRouter, screen, waitFor } from 'expo-router/testing-library';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator } from 'expo-image-manipulator';

jest.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
}));

const mockContext = {
  rotate: jest.fn(),
  crop: jest.fn(),
  renderAsync: jest.fn(),
};
jest.mock('expo-image-manipulator', () => ({
  ImageManipulator: { manipulate: jest.fn() },
  SaveFormat: { JPEG: 'jpeg' },
}));

const picker = jest.mocked(ImagePicker);
const manipulate = jest.mocked(ImageManipulator.manipulate);

beforeEach(() => {
  jest.clearAllMocks();
  picker.requestMediaLibraryPermissionsAsync.mockResolvedValue({ granted: true } as never);
  picker.launchImageLibraryAsync.mockResolvedValue({
    canceled: false,
    assets: [{ uri: 'file:///original.jpg', width: 4000, height: 3000 }],
  } as never);
  mockContext.rotate.mockReturnValue(mockContext);
  mockContext.crop.mockReturnValue(mockContext);
  mockContext.renderAsync.mockResolvedValue({ saveAsync: jest.fn().mockResolvedValue({ uri: 'file:///edited.jpg' }) });
  manipulate.mockReturnValue(mockContext as never);
});

async function openEditor() {
  const result = await renderRouter('./app', { initialUrl: '/profile' });
  const user = userEvent.setup();
  await user.press(await screen.findByRole('button', { name: 'Edit profile photo' }));
  await screen.findByTestId('edit-photo-screen');
  return { result, user };
}

describe('Fotoğraf düzenleme ekranı', () => {
  it('oran, döndürme ve parlaklık kontrollerini gösterir; fotoğraf seçilmeden kaydet kapalı', async () => {
    await openEditor();
    expect(screen.getByRole('radio', { name: 'Square 1:1' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Portrait 4:5' })).not.toBeChecked();
    expect(screen.getByRole('button', { name: 'Rotate 90°' })).toBeDisabled();
    expect(screen.getByLabelText('Brightness')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
  });

  it('kırpma, döndürme ve parlaklık uygulanıp kaydedilince profil önizlemesi güncellenir', async () => {
    const { result, user } = await openEditor();
    await user.press(screen.getByRole('button', { name: 'Choose from library' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled());

    await user.press(screen.getByRole('radio', { name: 'Portrait 4:5' }));
    await user.press(screen.getByRole('button', { name: 'Rotate 90°' }));
    await fireEvent(screen.getByTestId('brightness-slider'), 'valueChange', 20);
    expect(screen.getByText('+20')).toBeOnTheScreen();

    await user.press(screen.getByRole('button', { name: 'Save' }));

    expect(manipulate).toHaveBeenCalledWith('file:///original.jpg');
    expect(mockContext.rotate).toHaveBeenCalledWith(90);
    // 4000×3000 görüntü 90° dönünce 3000×4000 olur; ortalanmış 4:5 kırpma.
    expect(mockContext.crop).toHaveBeenCalledWith({ originX: 0, originY: 125, width: 3000, height: 3750 });

    await screen.findByTestId('profile-screen');
    expect(result.getPathname()).toBe('/profile');
    expect(screen.getByTestId('avatar-image').props.source).toEqual({ uri: 'file:///edited.jpg' });
    expect(StyleSheet.flatten(screen.getByTestId('brightness-overlay').props.style)).toMatchObject({
      backgroundColor: 'white',
      opacity: 0.2,
    });
  });

  it('galeri izni verilmezse açıklama gösterir', async () => {
    picker.requestMediaLibraryPermissionsAsync.mockResolvedValue({ granted: false } as never);
    const { user } = await openEditor();
    await user.press(screen.getByRole('button', { name: 'Choose from library' }));
    expect(await screen.findByText(/Photo library access was denied/)).toBeOnTheScreen();
    expect(picker.launchImageLibraryAsync).not.toHaveBeenCalled();
  });

  it('iptal edilince değişiklik kaydedilmeden profile döner', async () => {
    const { user } = await openEditor();
    await user.press(screen.getByRole('button', { name: 'Choose from library' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled());
    await user.press(screen.getByRole('button', { name: 'Cancel' }));
    await screen.findByTestId('profile-screen');
    expect(manipulate).not.toHaveBeenCalled();
    expect(screen.queryByTestId('brightness-overlay')).not.toBeOnTheScreen();
  });
});
