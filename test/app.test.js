const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

test('health, version and home page respond', async () => {
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const health = await (await fetch(`${base}/health`)).json();
    assert.deepStrictEqual(health, { status: 'ok' });
    const version = await (await fetch(`${base}/version`)).json();
    assert.strictEqual(version.version, '1.0.0');
    const home = await fetch(`${base}/`);
    assert.strictEqual(home.status, 200);
    assert.match(await home.text(), /Harness/);
  } finally {
    server.close();
  }
});
