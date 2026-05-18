class ChatScreen extends BaseComponent {
  render() {
    return `
      <section class="screen active-screen chat-screen">
        <header class="screen-top">
          <div>
            <p class="eyebrow">Chat seguro</p>
            <h1>Maison Aurora</h1>
          </div>
          <span class="status-chip">responde rápido</span>
        </header>
        <div class="message-list" id="message-list">
          ${this.service.getMessages().map((message) => this.#messageTemplate(message)).join('')}
        </div>
        <form class="chat-composer" id="chat-form">
          <input name="message" maxlength="320" placeholder="Digite sua mensagem">
          <button class="primary-button" type="submit">Enviar</button>
        </form>
      </section>
    `;
  }

  bind(container) {
    container.querySelector('#chat-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const message = this.service.addMessage(event.target.message.value);
      container.querySelector('#message-list').insertAdjacentHTML('beforeend', this.#messageTemplate(message));
      event.target.reset();
    });
  }

  #messageTemplate(message) {
    return `
      <article class="message-bubble ${message.mine ? 'is-mine' : ''}">
        <span>${this.safe(message.sender, 38)} · ${this.safe(message.time, 12)}</span>
        <p>${this.safe(message.text, 340)}</p>
      </article>
    `;
  }
}

if (typeof window !== 'undefined') {
  window.ChatScreen = ChatScreen;
}
