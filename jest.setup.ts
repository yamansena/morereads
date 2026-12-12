/**
 * Tüm testlerden önce çalışan ortak kurulum.
 * AsyncStorage'ın native modülü test ortamında yok; paketin resmi bellek içi mock'unu kullanıyoruz.
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);
