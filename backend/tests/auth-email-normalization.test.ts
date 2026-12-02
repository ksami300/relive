import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loginSchema, registerSchema } from '../src/modules/auth/auth.validation';

test('auth request schemas trim and lowercase email addresses', () => {
  const login = loginSchema.parse({
    body: { email: '  USER@Example.COM ', password: 'passphrase' },
  });
  const registration = registerSchema.parse({
    body: { email: '  USER@Example.COM ', password: 'passphrase', name: 'User' },
  });

  assert.equal(login.body.email, 'user@example.com');
  assert.equal(registration.body.email, 'user@example.com');
});
