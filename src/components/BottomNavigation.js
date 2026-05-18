class BottomNavigation extends BaseComponent {
  #isBound = false;

  #items = [
    { route: 'home', icon: '⌂', label: 'Home' },
    { route: 'schedule', icon: '◷', label: 'Agenda' },
    { route: 'queue', icon: '≋', label: 'Fila' },
    { route: 'chat', icon: '✦', label: 'Chat' },
    { route: 'profile', icon: '◎', label: 'Perfil' }
  ];

  render(activeRoute = 'home') {
    return `
      <div class="bottom-nav">
        ${this.#items.map((item) => `
          <button class="nav-pill ${item.route === activeRoute ? 'is-active' : ''}" data-route="${item.route}" type="button" aria-label="${item.label}">
            <span>${item.icon}</span>
            <small>${item.label}</small>
          </button>
        `).join('')}
      </div>
    `;
  }

  mount(container, activeRoute) {
    container.innerHTML = this.render(activeRoute);
    this.bind(container);
  }

  bind(container) {
    if (this.#isBound) return;

    container.addEventListener('click', (event) => {
      const button = event.target.closest('[data-route]');
      if (!button) return;
      this.router.navigate(button.dataset.route);
    });
    this.#isBound = true;
  }
}

if (typeof window !== 'undefined') {
  window.BottomNavigation = BottomNavigation;
}
