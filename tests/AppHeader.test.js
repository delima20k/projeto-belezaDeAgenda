const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

class AppHeaderModuleLoader {
  static load() {
    const filename = path.join(__dirname, '..', 'src', 'components', 'AppHeader.js');
    const code = fs.readFileSync(filename, 'utf8');
    const context = vm.createContext({
      module: { exports: {} },
      exports: {},
      BaseComponent: class {
        constructor(dependencies = {}) {
          this.router = dependencies.router;
          this.modal = dependencies.modal;
        }

        safe(value) {
          return String(value ?? '');
        }
      },
      window: {
        BaseComponent: class {
          constructor(dependencies = {}) {
            this.router = dependencies.router;
            this.modal = dependencies.modal;
          }

          safe(value) {
            return String(value ?? '');
          }
        }
      }
    });

    vm.runInContext(code, context, { filename });
    return context.module.exports.AppHeader;
  }
}

describe('AppHeader', () => {
  it('deve renderizar logo, nome central e botão hambúrguer acessível', () => {
    const AppHeader = AppHeaderModuleLoader.load();
    const header = new AppHeader();
    const markup = header.render();

    assert.equal(markup.includes('src/assets/icons/app-icon.svg'), true);
    assert.equal(markup.includes('Beleza Agenda'), true);
    assert.equal(markup.includes('aria-expanded="false"'), true);
    assert.equal(markup.includes('data-menu-toggle'), true);
  });

  it('deve renderizar overlay e painel lateral com ações principais', () => {
    const AppHeader = AppHeaderModuleLoader.load();
    const header = new AppHeader();
    const markup = header.render();

    assert.equal(markup.includes('data-menu-overlay'), true);
    assert.equal(markup.includes('Configurações'), true);
    assert.equal(markup.includes('Sair da conta'), true);
  });
});
