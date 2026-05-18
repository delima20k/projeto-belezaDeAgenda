import React from 'react';
import { motion } from 'framer-motion';

class AnimatedMenuButton extends React.Component {
  render() {
    const { isOpen, onClick } = this.props;

    return (
      <button
        type="button"
        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={isOpen}
        onClick={onClick}
        className="group grid h-12 w-12 place-items-center rounded-lg border border-white/70 bg-white/65 shadow-glam-soft outline-none backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-glam focus-visible:ring-4 focus-visible:ring-glam-lilac/40"
      >
        <span className="relative h-5 w-6">
          {[0, 1, 2].map((line) => (
            <motion.span
              key={line}
              className="absolute left-0 block h-0.5 w-6 rounded-full bg-glam-black"
              animate={this.#lineAnimation(line, isOpen)}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </span>
      </button>
    );
  }

  #lineAnimation(line, isOpen) {
    if (!isOpen) {
      return { y: line === 0 ? 0 : line === 1 ? 9 : 18, rotate: 0, opacity: 1 };
    }

    if (line === 0) return { y: 9, rotate: 45, opacity: 1 };
    if (line === 1) return { y: 9, rotate: 0, opacity: 0 };
    return { y: 9, rotate: -45, opacity: 1 };
  }
}

export default AnimatedMenuButton;
