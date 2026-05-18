class FeedCard extends BaseComponent {
  render(post) {
    return `
      <article class="feed-card" data-post-id="${this.safe(post.id)}">
        <header class="feed-header">
          <div class="avatar">${this.safe(post.avatar, 4)}</div>
          <div>
            <strong>${this.safe(post.author, 42)}</strong>
            <span>${this.safe(post.role, 48)} · ${this.safe(post.location, 40)}</span>
          </div>
          <button class="ghost-action" type="button" aria-label="Salvar post">♡</button>
        </header>
        <figure class="feed-visual">
          <img src="${this.safe(post.image, 120)}" alt="${this.safe(post.category, 60)}" loading="lazy">
          <figcaption>${this.safe(post.category, 48)}</figcaption>
        </figure>
        <div class="feed-body">
          <p>${this.safe(post.caption, 240)}</p>
          <div class="feed-actions">
            <button class="reaction-button" type="button" data-like="${this.safe(post.id)}">
              <span>♡</span><strong data-like-count>${post.likes.toLocaleString('pt-BR')}</strong>
            </button>
            <button class="reaction-button" type="button" data-comment="${this.safe(post.id)}">
              <span>✎</span><strong>${post.comments.length}</strong>
            </button>
            <button class="reaction-button" type="button" data-book="${this.safe(post.id)}">
              <span>＋</span><strong>Agendar</strong>
            </button>
          </div>
        </div>
      </article>
    `;
  }
}

if (typeof window !== 'undefined') {
  window.FeedCard = FeedCard;
}
