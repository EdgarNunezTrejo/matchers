import { Button } from '@/components';
import { render, screen, userEvent } from '@testing-library/react-native';

describe('Button', () => {
  it('renders its label and calls onPress when pressed', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();

    await render(<Button onPress={onPress}>Log in</Button>);
    await user.press(screen.getByRole('button', { name: 'Log in' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is marked busy while loading', async () => {
    await render(<Button onPress={jest.fn()} loading>Log in</Button>);

    expect(screen.getByRole('button', { name: 'Log in' })).toBeBusy();
  });

  it('is not busy by default', async () => {
    await render(<Button onPress={jest.fn()}>Log in</Button>);

    expect(screen.getByRole('button', { name: 'Log in' })).not.toBeBusy();
  });
});
