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
  // pnpm nests packages as node_modules/.pnpm/<pkg>@<ver>/node_modules/<pkg>, so `.pnpm` must be
  // allowed through; the inner node_modules/<pkg> segment is then checked against the allowlist.
  transformIgnorePatterns: [
    'node_modules/(?!(\\.pnpm|(jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|standard-navigation|@microsoft/signalr)',
  ],
};
