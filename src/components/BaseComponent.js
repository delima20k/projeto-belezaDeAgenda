class BaseComponent {
  constructor(dependencies = {}) {
    this.service = dependencies.service;
    this.router = dependencies.router;
    this.modal = dependencies.modal;
  }

  mount(container) {
    if (!container) throw new Error('Container não informado.');
    container.innerHTML = this.render();
    this.bind(container);
  }

  render() {
    return '';
  }

  bind() {}

  safe(value, maxLength = 500) {
    return window.Sanitizer.escapeHTML(window.Sanitizer.text(value, maxLength));
  }
}

if (typeof window !== 'undefined') {
  window.BaseComponent = BaseComponent;
}
