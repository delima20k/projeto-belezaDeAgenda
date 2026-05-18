const glamContentData = require('../assets/glamContentData.json');

class AgendaGlamContentService {
  #content;

  constructor(content = glamContentData) {
    this.#content = content;
  }

  getMenuItems() {
    return this.#clone(this.#content.menuItems);
  }

  getFeatures() {
    return this.#clone(this.#content.features);
  }

  getStats() {
    return this.#clone(this.#content.stats);
  }

  getCards() {
    return this.getProductCards();
  }

  getProductCards() {
    return this.#clone(this.#content.productCards);
  }

  getAppointments() {
    return this.#clone(this.#content.appointments);
  }

  getFooterLinks() {
    return this.#clone(this.#content.footerLinks);
  }

  #clone(value) {
    return JSON.parse(JSON.stringify(value));
  }
}

module.exports = { AgendaGlamContentService };
