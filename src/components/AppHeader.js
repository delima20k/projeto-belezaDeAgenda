class AppHeader extends BaseComponent {
  #container = null;
  #onKeyDown;

  constructor(dependencies = {}) {
    super(dependencies);
    this.#onKeyDown = (event) => {
      if (event.key === 'Escape') this.#close();
    };
  }

  render() {
    const user = {
      name: 'Marina Costa',
      email: 'marina@beleza.app',
      initials: 'MC'
    };

    return `
      <header class="app-header" aria-label="Cabeçalho principal">
        <div class="app-header__inner">
          <a class="app-header__brand" href="#home" aria-label="Beleza Agenda">
            <img src="src/assets/icons/app-icon.svg" alt="" width="40" height="40">
          </a>
          <strong class="app-header__title">Beleza Agenda</strong>
          <button
            class="hamburger-button"
            type="button"
            data-menu-toggle
            aria-label="Abrir menu"
            aria-controls="home-side-menu"
            aria-expanded="false"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
      <div class="side-menu-overlay" data-menu-overlay hidden></div>
      <aside class="side-menu" id="home-side-menu" aria-hidden="true" aria-label="Menu lateral">
        <div class="side-menu__profile">
          <div class="side-menu__avatar">${this.safe(user.initials, 4)}</div>
          <div>
            <strong>${this.safe(user.name, 48)}</strong>
            <span>${this.safe(user.email, 72)}</span>
          </div>
        </div>
        <nav class="side-menu__links" aria-label="Links do sistema">
          <button type="button" data-header-route="home">Home</button>
          <button type="button" data-header-route="schedule">Agendamentos</button>
          <button type="button" data-header-route="queue">Fila em tempo real</button>
          <button type="button" data-header-route="chat">Chat</button>
          <button type="button" data-header-route="profile">Perfil</button>
        </nav>
        <div class="side-menu__actions">
          <button class="side-menu__settings" type="button" data-open-settings>Configurações</button>
          <button class="side-menu__logout" type="button" data-header-route="auth">Sair da conta</button>
        </div>
      </aside>
    `;
  }

  bind(container) {
    this.#container = container;

    container.addEventListener('click', (event) => {
      if (event.target.closest('[data-menu-toggle]')) {
        this.#toggle();
        return;
      }

      if (event.target.closest('[data-menu-overlay]')) {
        this.#close();
        return;
      }

      const routeButton = event.target.closest('[data-header-route]');
      if (routeButton) {
        this.#close();
        this.router.navigate(routeButton.dataset.headerRoute);
        return;
      }

      if (event.target.closest('[data-open-settings]')) {
        this.#openSettings();
      }
    });

    this.#bindDocument();
  }

  #bindDocument() {
    if (typeof document === 'undefined') return;

    document.removeEventListener('keydown', this.#onKeyDown);
    document.addEventListener('keydown', this.#onKeyDown);
  }

  destroy() {
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', this.#onKeyDown);
    }
    this.#close();
  }

  #toggle() {
    this.#isOpen() ? this.#close() : this.#open();
  }

  #open() {
    if (!this.#container) return;

    const toggle = this.#container.querySelector('[data-menu-toggle]');
    const overlay = this.#container.querySelector('[data-menu-overlay]');
    const menu = this.#container.querySelector('.side-menu');

    this.#container.classList.add('is-menu-open');
    overlay.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fechar menu');
    menu.setAttribute('aria-hidden', 'false');
  }

  #close() {
    if (!this.#container) return;

    const toggle = this.#container.querySelector('[data-menu-toggle]');
    const overlay = this.#container.querySelector('[data-menu-overlay]');
    const menu = this.#container.querySelector('.side-menu');

    this.#container.classList.remove('is-menu-open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Abrir menu');
    menu?.setAttribute('aria-hidden', 'true');

    window.setTimeout(() => {
      if (!this.#isOpen() && overlay) overlay.hidden = true;
    }, 320);
  }

  #openSettings() {
    this.#close();
    this.modal.open('Configurações', `
      <div class="settings-preview">
        <p>Preferências de agenda, notificações e aparência ficarão aqui.</p>
      </div>
    `);
  }

  #isOpen() {
    return Boolean(this.#container?.classList.contains('is-menu-open'));
  }
}

if (typeof window !== 'undefined') {
  window.AppHeader = AppHeader;
}

if (typeof module !== 'undefined') {
  module.exports = { AppHeader };
}
