const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

class SanitizerModuleLoader {
  static load() {
    const filename = path.join(__dirname, '..', 'src', 'utils', 'Sanitizer.js');
    const code = fs.readFileSync(filename, 'utf8');
    const context = vm.createContext({
      module: { exports: {} },
      exports: {},
      window: {}
    });

    vm.runInContext(code, context, { filename });
    return context.module.exports.Sanitizer;
  }
}

describe('Sanitizer', () => {
  it('deve escapar HTML perigoso para innerHTML', () => {
    const Sanitizer = SanitizerModuleLoader.load();
    const input = '<img src=x onerror=alert(1)><script>alert(1)</script>';

    assert.equal(
      Sanitizer.escapeHTML(input),
      '&lt;img src=x onerror=alert(1)&gt;&lt;script&gt;alert(1)&lt;/script&gt;'
    );
  });

  it('deve limitar texto sem quebrar entradas nulas', () => {
    const Sanitizer = SanitizerModuleLoader.load();

    assert.equal(Sanitizer.text(null), '');
    assert.equal(Sanitizer.text('  Beleza premium  ', 7), 'Beleza');
  });
});
