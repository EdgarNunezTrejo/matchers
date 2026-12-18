import { SocialSignInGroup } from '@/components';
import { render, screen, userEvent } from '@testing-library/react-native';
import { Platform } from 'react-native';

// The real Apple button is a native view. Swap it for a plain pressable we can find and press.
jest.mock('expo-apple-authentication', () => {
  const { Pressable } = require('react-native');
  return {
    AppleAuthenticationButtonType: { SIGN_IN: 0 },
    AppleAuthenticationButtonStyle: { BLACK: 2 },
    AppleAuthenticationButton: ({ onPress }: { onPress: () => void }) => (
      <Pressable accessibilityRole="button" accessibilityLabel="Sign in with Apple" onPress={onPress} />
    ),
  };
});

const renderGroup = (props: Partial<React.ComponentProps<typeof SocialSignInGroup>> = {}) =>
  render(
    <SocialSignInGroup
      onGoogle={jest.fn()}
      onApple={jest.fn()}
      loadingGoogleAuth={false}
      loadingAppleAuth={false}
      {...props}
    />,
  );

describe('SocialSignInGroup', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('calls onGoogle when the Google button is pressed', async () => {
    const onGoogle = jest.fn();
    const user = userEvent.setup();

    await renderGroup({ onGoogle });
    await user.press(screen.getByRole('button', { name: 'Google' }));

    expect(onGoogle).toHaveBeenCalledTimes(1);
  });

  it('shows the Google button as busy while signing in', async () => {
    await renderGroup({ loadingGoogleAuth: true });

    expect(screen.getByRole('button', { name: 'Google' })).toBeBusy();
  });

  it('shows Sign in with Apple on iOS', async () => {
    const onApple = jest.fn();
    const user = userEvent.setup();
    jest.replaceProperty(Platform, 'OS', 'ios');

    await renderGroup({ onApple });
    await user.press(screen.getByRole('button', { name: 'Sign in with Apple' }));

    expect(onApple).toHaveBeenCalledTimes(1);
  });

  it('hides Sign in with Apple on Android', async () => {
    jest.replaceProperty(Platform, 'OS', 'android');

    await renderGroup();

    expect(screen.queryByRole('button', { name: 'Sign in with Apple' })).not.toBeOnTheScreen();
  });
});
