import { loginSchema } from '@/validators/loginSchema';

describe('loginSchema', () => {
  it('accepts an email and password', () => {
    const result = loginSchema.safeParse({ email: 'jane@example.com', password: 'secret' });

    expect(result.success).toBe(true);
  });

  it('reports a message for each missing field', () => {
    const result = loginSchema.safeParse({ email: '', password: '' });

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors).toEqual({
      email: ['Email is required'],
      password: ['Password is required'],
    });
  });
});
