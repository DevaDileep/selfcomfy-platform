import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { generateToken } from './generateToken';

test('generateToken refuses to issue tokens without JWT_SECRET', () => {
  const previousSecret = process.env.JWT_SECRET;
  delete process.env.JWT_SECRET;

  try {
    assert.throws(
      () => generateToken('user-123', 'student'),
      /JWT_SECRET must be configured/,
    );
  } finally {
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  }
});

test('generateToken signs a token with the configured secret and claims', () => {
  const previousSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'unit-test-secret';

  try {
    const token = generateToken('user-123', 'student');
    const payload = jwt.verify(token, 'unit-test-secret') as jwt.JwtPayload;

    assert.equal(payload.id, 'user-123');
    assert.equal(payload.role, 'student');
    assert.ok(payload.exp);
  } finally {
    if (previousSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = previousSecret;
  }
});
