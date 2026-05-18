class HomeScreen extends BaseComponent {
  #appHeader = null;

  render() {
    const salon = this.service.getSalonProfile();
    this.#appHeader = new window.AppHeader({ router: this.router, modal: this.modal });
    const stories = new window.StoryRail({ service: this.service, modal: this.modal });
    const feedCard = new window.FeedCard({ service: this.service, router: this.router, modal: this.modal });

    return `
      <section class="screen home-screen active-screen">
        <div id="app-header-slot">${this.#appHeader.render()}</div>
        <header class="home-top">
          <div>
            <p class="eyebrow">Olá, Marina</p>
            <h1>Escolhas lindas para hoje</h1>
          </div>
          <button class="icon-button" type="button" data-open-search aria-label="Buscar">⌕</button>
        </header>
        <section class="hero-panel">
          <div>
            <span class="status-chip">${this.safe(salon.openStatus, 32)}</span>
            <h2>${this.safe(salon.name, 48)}</h2>
            <p>${this.safe(salon.specialty, 120)}</p>
          </div>
          <div class="hero-score">
            <strong>${salon.rating}</strong>
            <span>${salon.reviews} avaliações</span>
          </div>
        </section>
        <div id="story-slot">${stories.render()}</div>
        <section class="section-heading">
          <h2>Feed social</h2>
          <span>curado por perto</span>
        </section>
        <div class="feed-list">
          ${this.service.getFeed().map((post) => feedCard.render(post)).join('')}
        </div>
      </section>
    `;
  }

  bind(container) {
    this.#appHeader.bind(container.querySelector('#app-header-slot'));
    new window.StoryRail({ service: this.service, modal: this.modal }).bind(container.querySelector('#story-slot'));

    container.addEventListener('click', (event) => {
      const like = event.target.closest('[data-like]');
      const comment = event.target.closest('[data-comment]');
      const book = event.target.closest('[data-book]');

      if (like) this.#handleLike(like);
      if (comment) this.#openComment(comment.dataset.comment);
      if (book) this.router.navigate('schedule', { postId: book.dataset.book });
      if (event.target.closest('[data-open-search]')) this.#openSearch();
    });
  }

  #handleLike(button) {
    const result = this.service.toggleLike(button.dataset.like);
    button.classList.toggle('is-liked', result.liked);
    button.querySelector('[data-like-count]').textContent = result.likes.toLocaleString('pt-BR');
  }

  #openComment(postId) {
    this.modal.open('Novo comentário', `
      <form class="modal-form" data-comment-form="${window.Sanitizer.attribute(postId)}">
        <label>
          <span>Comentário</span>
          <textarea name="comment" maxlength="220" placeholder="Escreva com delicadeza..."></textarea>
        </label>
        <button class="primary-button" type="submit">Publicar</button>
      </form>
    `);

    document.querySelector('[data-comment-form]').addEventListener('submit', (event) => {
      event.preventDefault();
      this.service.addComment(postId, event.target.comment.value);
      this.modal.close();
    });
  }

  #openSearch() {
    this.modal.open('Busca refinada', `
      <div class="search-modal">
        <input type="search" placeholder="Salão, profissional ou serviço">
        <div class="suggestion-grid">
          <span>morena iluminada</span>
          <span>barba premium</span>
          <span>sobrancelha soft</span>
          <span>make glow</span>
        </div>
      </div>
    `);
  }

  destroy() {
    this.#appHeader?.destroy();
  }
}

if (typeof window !== 'undefined') {
  window.HomeScreen = HomeScreen;
}
