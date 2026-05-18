const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

describe('ImageUploadPolicy', () => {
  it('deve aceitar imagens suportadas dentro do limite', async () => {
    const { ImageUploadPolicy } = await import('../src/services/ImageUploadPolicy.mjs');
    const policy = new ImageUploadPolicy({ maxBytes: 2048 });
    const result = policy.validate({ type: 'image/webp', size: 1024 });

    assert.deepEqual(result, { isValid: true, message: '' });
  });

  it('deve rejeitar MIME type inseguro', async () => {
    const { ImageUploadPolicy } = await import('../src/services/ImageUploadPolicy.mjs');
    const policy = new ImageUploadPolicy({ maxBytes: 2048 });
    const result = policy.validate({ type: 'image/svg+xml', size: 1024 });

    assert.equal(result.isValid, false);
    assert.match(result.message, /PNG, JPG ou WEBP/i);
  });

  it('deve rejeitar arquivos acima do tamanho permitido', async () => {
    const { ImageUploadPolicy } = await import('../src/services/ImageUploadPolicy.mjs');
    const policy = new ImageUploadPolicy({ maxBytes: 1024 });
    const result = policy.validate({ type: 'image/jpeg', size: 2048 });

    assert.equal(result.isValid, false);
    assert.match(result.message, /muito grande/i);
  });
});
