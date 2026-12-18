import Login from '@/app/(auth)/login';
import { render, screen, userEvent } from '@testing-library/react-native';
import { router } from 'expo-router';

// The screen's job is wiring: form -> validation -> hooks. The hooks talk to the network and
// native SDKs, so they're replaced with fakes and we assert on what the screen passes them.
const mockSignIn = jest.fn();
const mockSignInWithGoogle = jest.fn();
const mockSigninWithApple = jest.fn();

jest.mock('@/hooks/use-auth', () => () => ({ signIn: mockSignIn, loadingLogIn: false }));
jest.mock('@/hooks/use-google-auth', () => () => ({
  signInWithGoogle: mockSignInWithGoogle,
  loadingGoogleAuth: false,
}));
jest.mock('@/hooks/use-apple-auth', () => () => ({
  signinWithApple: mockSigninWithApple,
  loadingAppleAuth: false,
}));
jest.mock('expo-router', () => ({
  router: { dismissTo: jest.fn() },
  useRouter: () => ({ back: jest.fn() }),
}));

describe('Login screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('signs in with the entered credentials', async () => {
    const user = userEvent.setup();
    await render(<Login />);

    await user.type(screen.getByLabelText('EMAIL ADDRESS'), 'jane@example.com');
    await user.type(screen.getByLabelText('PASSWORD'), 'secret');
    await user.press(screen.getByRole('button', { name: 'Log in' }));

    expect(mockSignIn).toHaveBeenCalledWith({ email: 'jane@example.com', password: 'secret' });
  });

  it('shows validation errors and does not sign in when fields are empty', async () => {
    const user = userEvent.setup();
    await render(<Login />);

    await user.press(screen.getByRole('button', { name: 'Log in' }));

    expect(await screen.findByText('EMAIL IS REQUIRED')).toBeOnTheScreen();
    expect(screen.getByText('PASSWORD IS REQUIRED')).toBeOnTheScreen();
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  it('starts Google sign in', async () => {
    const user = userEvent.setup();
    await render(<Login />);

    await user.press(screen.getByRole('button', { name: 'Google' }));

    expect(mockSignInWithGoogle).toHaveBeenCalledTimes(1);
  });

  it('navigates to register from the sign up link', async () => {
    const user = userEvent.setup();
    await render(<Login />);

    await user.press(screen.getByRole('link', { name: 'Sign up' }));

    expect(router.dismissTo).toHaveBeenCalledWith('/(auth)/register');
  });
});
