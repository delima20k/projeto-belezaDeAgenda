const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { StaticServer } = require('../scripts/StaticServer.js');

class LocalServerTestHarness {
  static occupy(port) {
    const server = http.createServer((request, response) => {
      response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('busy');
    });

    return new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(port, () => resolve(server));
    });
  }

  static close(server) {
    return new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

describe('StaticServer', () => {
  it('deve usar a próxima porta disponível quando a porta inicial estiver ocupada', async () => {
    const busy = await LocalServerTestHarness.occupy(4280);
    const server = new StaticServer(process.cwd(), { port: 4280, maxPortAttempts: 2 });

    try {
      const started = await server.start();
      assert.equal(started.port, 4281);
    } finally {
      await server.stop();
      await LocalServerTestHarness.close(busy);
    }
  });
});
