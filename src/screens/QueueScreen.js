class QueueScreen extends BaseComponent {
  #timer;

  render() {
    return `
      <section class="screen active-screen">
        <header class="screen-top">
          <div>
            <p class="eyebrow">Fila em tempo real</p>
            <h1>Acompanhe sem ansiedade</h1>
          </div>
          <span class="live-dot">online</span>
        </header>
        <div class="queue-board">
          ${this.service.getQueue().map((item, index) => `
            <article class="queue-card">
              <span>${String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>${this.safe(item.client, 32)}</strong>
                <p>${this.safe(item.service, 52)}</p>
              </div>
              <em>${this.safe(item.eta, 24)}</em>
              <small>${this.safe(item.status, 24)}</small>
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }

  bind(container) {
    this.#timer = window.setInterval(() => {
      const dot = container.querySelector('.live-dot');
      if (dot) dot.classList.toggle('is-pulsing');
    }, 1600);
  }

  destroy() {
    if (this.#timer) window.clearInterval(this.#timer);
  }
}

if (typeof window !== 'undefined') {
  window.QueueScreen = QueueScreen;
}
