import assert from 'node:assert/strict';
import { test } from 'node:test';
import app from '../src/app';

test('health endpoint responds without authentication and accepts Vercel previews', async () => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise<void>((resolve) => server.once('listening', resolve));

  try {
    const address = server.address();
    assert.ok(address && typeof address !== 'string');

    const previewOrigin = 'https://relive-feature-branch.vercel.app';
    const response = await fetch(`http://127.0.0.1:${address.port}/health`, {
      headers: { Origin: previewOrigin },
    });

    assert.equal(response.status, 200);
    assert.equal(response.headers.get('access-control-allow-origin'), previewOrigin);
    assert.equal((await response.json()).status, 'ok');
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
