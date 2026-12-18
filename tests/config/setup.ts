// Runs before every test file, after the Jest environment is ready.

// SafeAreaView / useSafeAreaInsets need a native provider; the library ships a Jest mock.
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
