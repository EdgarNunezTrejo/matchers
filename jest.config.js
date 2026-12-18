/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/tests/config/setup.ts'],
  testMatch: ['<rootDir>/tests/**/*.test.ts?(x)'],
  transform: {
    // Metro loads .svg files through react-native-svg-transformer; Jest needs its own stand-in.
    '\\.svg$': '<rootDir>/tests/config/svg-transform.js',
  },
  moduleNameMapper: {
    // Mirror the path aliases from tsconfig.json.
    '^@/assets/(.*)$': '<rootDir>/assets/$1',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|standard-navigation)',
  ],
};
