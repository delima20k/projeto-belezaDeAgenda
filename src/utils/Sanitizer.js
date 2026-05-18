class Sanitizer {
  static #ENTITY_MAP = new Map([
    ['&', '&amp;'],
    ['<', '&lt;'],
    ['>', '&gt;'],
    ['"', '&quot;'],
    ["'", '&#039;']
  ]);

  static text(value, maxLength = 280) {
    if (value === null || value === undefined) return '';

    return String(value).trim().slice(0, Math.max(0, maxLength)).trim();
  }

  static escapeHTML(value) {
    return Sanitizer.text(value, 5000).replace(/[&<>"']/g, (char) => Sanitizer.#ENTITY_MAP.get(char));
  }

  static attribute(value, maxLength = 160) {
    return Sanitizer.escapeHTML(Sanitizer.text(value, maxLength));
  }
}

if (typeof window !== 'undefined') {
  window.Sanitizer = Sanitizer;
}

if (typeof module !== 'undefined') {
  module.exports = { Sanitizer };
}
