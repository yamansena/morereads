/**
 * Jest yapılandırması.
 * jest-expo preset'i Expo modüllerinin native taraflarını otomatik mock'lar;
 * transformIgnorePatterns listesi, ESM olarak yayımlanan RN/Expo paketlerinin
 * Babel'den geçirilmesi gerektiği için genişletildi.
 */
module.exports = {
  preset: 'jest-expo',
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testTimeout: 20000,
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|@tanstack/.*|i18next|react-i18next|standard-navigation)',
  ],
};
