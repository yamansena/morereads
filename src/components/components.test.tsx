import { StyleSheet } from 'react-native';
import { screen, userEvent } from '@testing-library/react-native';
import { renderWithProviders } from '@/test/renderWithProviders';
import { Button } from './Button';
import { BookCover, coverInitials } from './BookCover';
import { IconButton } from './IconButton';
import { RatingInput } from './RatingInput';
import { SegmentedControl } from './SegmentedControl';
import { brightnessOverlay } from './Avatar';

/** Bir öğenin düzleştirilmiş stilini döndürür. */
function styleOf(element: { props: { style?: unknown } }) {
  return StyleSheet.flatten(element.props.style as never) as Record<string, unknown>;
}

describe('Button', () => {
  it('birincil buton vurgu token’ını kullanır ve en az 44 pt yüksekliktedir', async () => {
    await renderWithProviders(<Button label="Kaydet" onPress={jest.fn()} />);
    const button = screen.getByRole('button', { name: 'Kaydet' });
    expect(button).toHaveStyle({ backgroundColor: '#2563EB' });
    expect(Number(styleOf(button).minHeight)).toBeGreaterThanOrEqual(44);
  });

  it('dokununca onPress çağrılır, devre dışıyken çağrılmaz', async () => {
    const user = userEvent.setup();
    const onPress = jest.fn();
    const { rerender } = await renderWithProviders(<Button label="Kaydet" onPress={onPress} />);
    await user.press(screen.getByRole('button', { name: 'Kaydet' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    await rerender(<Button label="Kaydet" onPress={onPress} disabled />);
    expect(screen.getByRole('button', { name: 'Kaydet' })).toBeDisabled();
  });
});

describe('IconButton', () => {
  it('erişilebilirlik etiketine sahip ve 44×44 alan kaplar', async () => {
    await renderWithProviders(<IconButton icon="settings-outline" accessibilityLabel="Ayarlar" onPress={jest.fn()} />);
    const button = screen.getByRole('button', { name: 'Ayarlar' });
    const style = styleOf(button);
    expect(Number(style.minWidth)).toBeGreaterThanOrEqual(44);
    expect(Number(style.minHeight)).toBeGreaterThanOrEqual(44);
  });
});

describe('SegmentedControl', () => {
  it('seçili sekmeyi işaretler ve değişimi bildirir', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    await renderWithProviders(
      <SegmentedControl
        accessibilityLabel="Durum"
        value="a"
        onChange={onChange}
        options={[
          { value: 'a', label: 'Bir' },
          { value: 'b', label: 'İki' },
        ]}
      />,
    );
    expect(screen.getByRole('tab', { name: 'Bir' })).toBeSelected();
    await user.press(screen.getByRole('tab', { name: 'İki' }));
    expect(onChange).toHaveBeenCalledWith('b');
  });
});

describe('RatingInput', () => {
  it('yıldıza dokununca puan verir, aynı yıldıza tekrar dokununca temizler', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    const { rerender } = await renderWithProviders(<RatingInput value={null} onChange={onChange} />);
    await user.press(screen.getByRole('button', { name: 'Rate 4 stars' }));
    expect(onChange).toHaveBeenLastCalledWith(4);
    await rerender(<RatingInput value={4} onChange={onChange} />);
    await user.press(screen.getByRole('button', { name: 'Clear rating' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
});

describe('BookCover', () => {
  it('başlığın ilk iki kelimesinin baş harflerini kullanır', () => {
    expect(coverInitials('Kürk Mantolu Madonna')).toBe('KM');
    expect(coverInitials('ince memed')).toBe('İM');
    expect(coverInitials('1984')).toBe('1');
  });

  it('etiket verilince görsel olarak duyurulur', async () => {
    await renderWithProviders(<BookCover title="Dune" color="#92400E" accessibilityLabel="Dune kapağı" />);
    expect(screen.getByRole('image', { name: 'Dune kapağı' })).toBeOnTheScreen();
  });
});

describe('brightnessOverlay', () => {
  it('artı değerde beyaz, eksi değerde siyah katman verir ve sınırlar', () => {
    expect(brightnessOverlay(0)).toEqual({ color: 'white', opacity: 0 });
    expect(brightnessOverlay(30)).toEqual({ color: 'white', opacity: 0.3 });
    expect(brightnessOverlay(-20)).toEqual({ color: 'black', opacity: 0.2 });
    expect(brightnessOverlay(-200)).toEqual({ color: 'black', opacity: 0.5 });
  });
});
