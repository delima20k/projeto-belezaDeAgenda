class ModalController {
  #container;

  constructor(container) {
    this.#container = container;
  }

  open(title, content) {
    this.#container.innerHTML = `
      <div class="modal-backdrop" data-close-modal>
        <article class="soft-modal" role="dialog" aria-modal="true" aria-label="${window.Sanitizer.attribute(title)}">
          <button class="icon-button modal-close" type="button" data-close-modal aria-label="Fechar">×</button>
          <h2>${window.Sanitizer.escapeHTML(title)}</h2>
          <div class="modal-content">${content}</div>
        </article>
      </div>
    `;
    this.#container.classList.add('is-open');
  }

  close() {
    this.#container.classList.remove('is-open');
    this.#container.innerHTML = '';
  }

  bind() {
    this.#container.addEventListener('click', (event) => {
      if (event.target.closest('[data-close-modal]')) {
        this.close();
      }
    });
  }
}

if (typeof window !== 'undefined') {
  window.ModalController = ModalController;
}
