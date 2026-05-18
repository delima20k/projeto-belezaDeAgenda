class StoryRail extends BaseComponent {
  render() {
    const stories = this.service.getStories();

    return `
      <section class="story-rail" aria-label="Stories em vídeo">
        ${stories.map((story) => `
          <button class="story-bubble" type="button" data-story="${this.safe(story.id)}">
            <span class="story-ring" style="--progress: ${Number(story.progress)}%">
              <span>${this.safe(story.initials, 4)}</span>
            </span>
            <strong>${this.safe(story.author, 24)}</strong>
            <small>${this.safe(story.badge, 16)}</small>
          </button>
        `).join('')}
      </section>
    `;
  }

  bind(container) {
    container.querySelectorAll('[data-story]').forEach((button) => {
      button.addEventListener('click', () => {
        this.modal.open('Story em vídeo', `
          <div class="video-story-preview">
            <div class="play-orb">▶</div>
            <p>Preview otimizado. O vídeo completo carrega somente no toque para reduzir banda.</p>
          </div>
        `);
      });
    });
  }
}

if (typeof window !== 'undefined') {
  window.StoryRail = StoryRail;
}
