class ImageUploadPolicy {
  static #DEFAULT_MAX_BYTES = 2 * 1024 * 1024;
  static #ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

  #maxBytes;

  constructor(options = {}) {
    this.#maxBytes = Number.isFinite(options.maxBytes) && options.maxBytes > 0
      ? options.maxBytes
      : ImageUploadPolicy.#DEFAULT_MAX_BYTES;
  }

  validate(file) {
    if (!file) {
      return this.#invalid('Selecione uma imagem PNG, JPG ou WEBP.');
    }

    const type = String(file.type || '').toLowerCase();
    if (!ImageUploadPolicy.#ALLOWED_TYPES.has(type)) {
      return this.#invalid('Use uma imagem PNG, JPG ou WEBP.');
    }

    const size = Number(file.size || 0);
    if (!Number.isFinite(size) || size <= 0) {
      return this.#invalid('A imagem selecionada esta vazia.');
    }

    if (size > this.#maxBytes) {
      return this.#invalid(`A imagem esta muito grande. Limite de ${this.maxMegabytes()} MB.`);
    }

    return { isValid: true, message: '' };
  }

  maxMegabytes() {
    return Math.round((this.#maxBytes / (1024 * 1024)) * 10) / 10;
  }

  #invalid(message) {
    return { isValid: false, message };
  }
}

export { ImageUploadPolicy };
