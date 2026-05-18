class AppController {
  #service;
  #router;
  #modal;
  #bottomNavigation;
  #screenRoot;
  #navRoot;
  #activeScreen;

  constructor() {
    this.#service = new window.SocialDataService();
    this.#screenRoot = document.getElementById('screen-root');
    this.#navRoot = document.getElementById('bottom-nav-root');
    this.#modal = new window.ModalController(document.getElementById('modal-root'));
    this.#router = new window.AppRouter((screen, route, payload) => this.#renderScreen(screen, route, payload));
    this.#bottomNavigation = new window.BottomNavigation({ router: this.#router });
  }

  start() {
    this.#modal.bind();
    this.#mountSplash();
    this.#registerRoutes();
    this.#registerServiceWorker();

    window.setTimeout(() => {
      document.getElementById('splash-root').classList.add('is-hidden');
      this.#router.start('auth');
    }, 950);
  }

  #registerRoutes() {
    const deps = { service: this.#service, router: this.#router, modal: this.#modal };

    this.#router
      .register('auth', new window.AuthScreen(deps))
      .register('home', new window.HomeScreen(deps))
      .register('schedule', new window.ScheduleScreen(deps))
      .register('queue', new window.QueueScreen(deps))
      .register('chat', new window.ChatScreen(deps))
      .register('profile', new window.ProfileScreen(deps));
  }

  #mountSplash() {
    new window.PremiumSplash().mount(document.getElementById('splash-root'));
  }

  #renderScreen(screen, route) {
    if (this.#activeScreen?.destroy) {
      this.#activeScreen.destroy();
    }

    this.#activeScreen = screen;
    screen.mount(this.#screenRoot);
    this.#navRoot.classList.toggle('is-visible', route !== 'auth');

    if (route !== 'auth') {
      this.#bottomNavigation.mount(this.#navRoot, route);
    } else {
      this.#navRoot.innerHTML = '';
    }
  }

  #registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    new AppController().start();
  });
}
