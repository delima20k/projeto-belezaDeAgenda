const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

class StaticServer {
  static #PORT = 4173;

  static #CONTENT_TYPES = new Map([
    ['.html', 'text/html; charset=utf-8'],
    ['.css', 'text/css; charset=utf-8'],
    ['.js', 'text/javascript; charset=utf-8'],
    ['.svg', 'image/svg+xml'],
    ['.webmanifest', 'application/manifest+json']
  ]);

  #root;
  #port;
  #maxPortAttempts;
  #server;

  constructor(root = process.cwd(), options = {}) {
    this.#root = root;
    this.#port = Number(options.port || process.env.PORT || StaticServer.#PORT);
    this.#maxPortAttempts = Number(options.maxPortAttempts || 10);
    this.#server = null;
  }

  start() {
    return this.#listen(this.#port, 0);
  }

  stop() {
    if (!this.#server?.listening) return Promise.resolve();

    return new Promise((resolve, reject) => {
      this.#server.close((error) => (error ? reject(error) : resolve()));
    });
  }

  #handle(request, response) {
    if (request.method !== 'GET') {
      this.#send(response, 405, 'text/plain; charset=utf-8', 'Method not allowed');
      return;
    }

    const file = this.#resolveFile(request.url);
    if (!file) {
      this.#send(response, 403, 'text/plain; charset=utf-8', 'Forbidden');
      return;
    }

    fs.readFile(file, (error, data) => {
      if (error) {
        this.#send(response, 404, 'text/plain; charset=utf-8', 'Not found');
        return;
      }

      this.#send(response, 200, this.#contentType(file), data);
    });
  }

  #resolveFile(requestUrl) {
    const url = new URL(requestUrl, `http://localhost:${this.#port}`);
    const normalizedPath = path.normalize(url.pathname).replace(/^([/\\])+/, '');
    const file = path.join(this.#root, normalizedPath || 'index.html');

    return file.startsWith(this.#root) ? file : null;
  }

  #contentType(file) {
    return StaticServer.#CONTENT_TYPES.get(path.extname(file)) || 'application/octet-stream';
  }

  #send(response, status, contentType, body) {
    response.writeHead(status, { 'Content-Type': contentType });
    response.end(body);
  }

  #listen(port, attempt) {
    return new Promise((resolve, reject) => {
      const server = http.createServer((request, response) => this.#handle(request, response));

      server.once('error', (error) => {
        if (error.code === 'EADDRINUSE' && attempt + 1 < this.#maxPortAttempts) {
          this.#listen(port + 1, attempt + 1).then(resolve, reject);
          return;
        }

        reject(error);
      });

      server.listen(port, () => {
        this.#server = server;
        this.#port = port;
        process.stdout.write(`http://localhost:${port}\n`);
        resolve({ port });
      });
    });
  }
}

if (require.main === module) {
  new StaticServer().start().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}

module.exports = { StaticServer };
