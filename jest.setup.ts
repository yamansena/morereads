/**
 * Tüm testlerden önce çalışan ortak kurulum.
 * AsyncStorage'ın native modülü test ortamında yok; paketin resmi bellek içi mock'unu kullanıyoruz.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '@/i18n';

// Her test temiz bir depo ve İngilizce ile başlar; bir testteki tercih değişikliği diğerine sızmasın.
beforeEach(async () => {
  await AsyncStorage.clear();
  await i18n.changeLanguage('en');
});

import { configure } from '@testing-library/react-native';

// renderRouter tüm rota ağacını fake timer'larla render ettiği için varsayılan 1 sn bekleme, yavaş CI makinelerinde yetmiyor.
configure({ asyncUtilTimeout: 5000 });
