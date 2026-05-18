class ScrollBlurController {
  #threshold;
  #onChange;
  #onScroll;

  constructor(onChange, threshold = 12) {
    this.#threshold = threshold;
    this.#onChange = onChange;
    this.#onScroll = () => this.#sync();
  }

  start() {
    this.#sync();
    window.addEventListener('scroll', this.#onScroll, { passive: true });
  }

  stop() {
    window.removeEventListener('scroll', this.#onScroll);
  }

  #sync() {
    this.#onChange(window.scrollY > this.#threshold);
  }
}

export default ScrollBlurController;
