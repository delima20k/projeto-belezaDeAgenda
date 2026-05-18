class AuthScreen extends BaseComponent {
  render() {
    return `
      <section class="screen auth-screen active-screen">
        <div class="auth-hero">
          <div class="brand-line">
            <img src="src/assets/icons/app-icon.svg" alt="" width="54" height="54">
            <span>Beleza Agenda</span>
          </div>
          <h1>Sua beleza, sua rede, seu horário perfeito.</h1>
          <p>Entre para descobrir salões, profissionais, tendências em vídeo e agendamentos com cuidado premium.</p>
        </div>
        <form class="glass-panel auth-panel" id="auth-form">
          <label>
            <span>E-mail</span>
            <input type="email" name="email" autocomplete="email" value="marina@beleza.app" required>
          </label>
          <label>
            <span>Senha</span>
            <input type="password" name="password" autocomplete="current-password" value="beleza2026" required minlength="6">
          </label>
          <button class="primary-button" type="submit">Entrar no app</button>
          <button class="text-button" type="button" data-preview>Conhecer como visitante</button>
        </form>
      </section>
    `;
  }

  bind(container) {
    container.querySelector('#auth-form').addEventListener('submit', (event) => {
      event.preventDefault();
      this.router.navigate('home');
    });

    container.querySelector('[data-preview]').addEventListener('click', () => {
      this.router.navigate('home');
    });
  }
}

if (typeof window !== 'undefined') {
  window.AuthScreen = AuthScreen;
}
