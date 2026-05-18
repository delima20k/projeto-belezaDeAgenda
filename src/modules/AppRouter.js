class AppRouter {
  #routes;
  #activeRoute;
  #onChange;

  constructor(onChange) {
    this.#routes = new Map();
    this.#activeRoute = 'auth';
    this.#onChange = onChange;
  }

  register(route, screen) {
    if (!route || !screen) {
      throw new Error('Rota inválida.');
    }

    this.#routes.set(route, screen);
    return this;
  }

  get activeRoute() {
    return this.#activeRoute;
  }

  start(initialRoute = 'auth') {
    this.navigate(initialRoute);
  }

  navigate(route, payload = {}) {
    const screen = this.#routes.get(route);

    if (!screen) {
      throw new Error(`Tela não registrada: ${route}`);
    }

    this.#activeRoute = route;
    this.#onChange(screen, route, payload);
  }
}

if (typeof window !== 'undefined') {
  window.AppRouter = AppRouter;
}
