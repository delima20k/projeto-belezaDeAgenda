import React from 'react';
import AnimatedMenuButton from './AnimatedMenuButton.jsx';

class Header extends React.Component {
  state = {
    hasScrolled: false
  };

  #onScroll = () => {
    const next = window.scrollY > 12;
    if (next !== this.state.hasScrolled) {
      this.setState({ hasScrolled: next });
    }
  };

  componentDidMount() {
    window.addEventListener('scroll', this.#onScroll, { passive: true });
    this.#onScroll();
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.#onScroll);
  }

  render() {
    const { isMenuOpen, onToggleMenu } = this.props;

    return (
      <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4">
        <div
          className={`mx-auto grid h-16 max-w-6xl grid-cols-[3rem_1fr_3rem] items-center rounded-lg border px-2 transition-all duration-300 ${
            this.state.hasScrolled
              ? 'border-white/80 bg-white/72 shadow-glam backdrop-blur-2xl'
              : 'border-white/55 bg-white/42 shadow-glam-soft backdrop-blur-xl'
          }`}
        >
          <a href="#home" className="grid h-12 w-12 place-items-center rounded-lg bg-white/75 shadow-glam-soft outline-none transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-glam-lilac/40" aria-label="Agenda Glam">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-glam-rose via-glam-blush to-glam-lilac text-sm font-black text-white">AG</span>
          </a>
          <strong className="truncate text-center text-lg font-black text-glam-black sm:text-2xl">Agenda Glam</strong>
          <AnimatedMenuButton isOpen={isMenuOpen} onClick={onToggleMenu} />
        </div>
      </header>
    );
  }
}

export default Header;
