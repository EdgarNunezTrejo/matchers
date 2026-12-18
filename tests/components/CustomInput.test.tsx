import { CustomInput } from '@/components';
import { render, screen, userEvent } from '@testing-library/react-native';

describe('CustomInput', () => {
  it('shows the label and forwards typed text', async () => {
    const onChangeText = jest.fn();
    const user = userEvent.setup();

    await render(<CustomInput label="Email address" onChangeText={onChangeText} required />);
    await user.type(screen.getByLabelText('Email address'), 'jane@example.com');

    expect(screen.getByText('EMAIL ADDRESS')).toBeOnTheScreen();
    expect(onChangeText).toHaveBeenLastCalledWith('jane@example.com');
  });

  it('marks the field as optional when it is not required', async () => {
    await render(<CustomInput label="Nickname" />);

    expect(screen.getByText('Optional')).toBeOnTheScreen();
  });

  it('does not mark required fields as optional', async () => {
    await render(<CustomInput label="Email address" required />);

    expect(screen.queryByText('Optional')).not.toBeOnTheScreen();
  });

  it('shows the error message in upper case', async () => {
    await render(<CustomInput label="Email address" error="Email is required" required />);

    expect(screen.getByText('EMAIL IS REQUIRED')).toBeOnTheScreen();
  });

  describe('password mode', () => {
    it('hides the text until the user toggles it', async () => {
      const user = userEvent.setup();

      await render(<CustomInput label="Password" isPassword required />);
      const input = screen.getByLabelText('Password');

      expect(input).toHaveProp('secureTextEntry', true);

      await user.press(screen.getByRole('button', { name: 'Show password' }));
      expect(input).toHaveProp('secureTextEntry', false);

      await user.press(screen.getByRole('button', { name: 'Hide password' }));
      expect(input).toHaveProp('secureTextEntry', true);
    });

    it('has no visibility toggle for normal inputs', async () => {
      await render(<CustomInput label="Email address" required />);

      expect(screen.queryByRole('button', { name: 'Show password' })).not.toBeOnTheScreen();
    });
  });
});
