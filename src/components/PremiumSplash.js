class PremiumSplash extends BaseComponent {
  render() {
    return `
      <div class="splash-card" role="status">
        <div class="brand-mark" aria-hidden="true">
          <span></span>
        </div>
        <div>
          <p class="eyebrow">Beleza Agenda</p>
          <h1>Agenda social para experiências de beleza memoráveis.</h1>
        </div>
        <div class="splash-loader" aria-hidden="true"></div>
      </div>
    `;
  }
}

if (typeof window !== 'undefined') {
  window.PremiumSplash = PremiumSplash;
}
