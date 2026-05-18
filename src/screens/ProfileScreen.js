class ProfileScreen extends BaseComponent {
  render() {
    const client = this.service.getClientProfile();
    const salon = this.service.getSalonProfile();

    return `
      <section class="screen active-screen">
        <header class="profile-cover">
          <div class="profile-avatar">MC</div>
          <div>
            <p class="eyebrow">${this.safe(client.role, 32)}</p>
            <h1>${this.safe(client.name, 52)}</h1>
            <span>${this.safe(client.city, 32)} · ${client.appointments} visitas</span>
          </div>
        </header>
        <section class="profile-grid">
          <article class="glass-panel profile-card">
            <span>Preferências</span>
            <strong>${this.safe(client.skinTone, 42)}</strong>
            <p>${this.safe(client.note, 120)}</p>
          </article>
          <article class="glass-panel profile-card">
            <span>Salão favorito</span>
            <strong>${this.safe(salon.name, 48)}</strong>
            <p>${this.safe(salon.distance, 20)} · ${salon.rating} estrelas</p>
          </article>
        </section>
        <section class="portfolio-strip">
          <img src="src/assets/visuals/studio-aurora.svg" alt="Portfolio Aurora" loading="lazy">
          <img src="src/assets/visuals/studio-blush.svg" alt="Portfolio Blush" loading="lazy">
          <img src="src/assets/visuals/studio-peach.svg" alt="Portfolio Peach" loading="lazy">
        </section>
      </section>
    `;
  }
}

if (typeof window !== 'undefined') {
  window.ProfileScreen = ProfileScreen;
}
