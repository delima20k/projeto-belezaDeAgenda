import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AvatarUpload from './AvatarUpload.jsx';
import GlamContent from '../assets/glamContent.js';

class Sidebar extends React.Component {
  #previousOverflow = '';

  #onKeyDown = (event) => {
    if (event.key === 'Escape') {
      this.props.onClose?.();
    }
  };

  componentDidMount() {
    this.#syncOpenState();
  }

  componentDidUpdate(previousProps) {
    if (previousProps.isOpen !== this.props.isOpen) {
      this.#syncOpenState();
    }
  }

  componentWillUnmount() {
    this.#unlockBody();
  }

  render() {
    const { isOpen, onAvatarUploaded, onClose } = this.props;

    return (
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Fechar menu"
              className="fixed inset-0 z-40 bg-glam-black/42 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-dvh w-[86vw] max-w-[430px] flex-col gap-6 overflow-y-auto border-l border-white/70 bg-glam-ice/92 px-5 pb-8 pt-8 shadow-[-30px_0_90px_rgba(23,17,20,.18)] backdrop-blur-2xl sm:w-[420px]"
              initial={{ x: '105%', opacity: 0.92 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '105%', opacity: 0.92 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Menu lateral"
            >
              <div className="rounded-lg border border-white/75 bg-white/65 p-5 shadow-glam-soft">
                <AvatarUpload onUploaded={onAvatarUploaded} />
                <div className="mt-4">
                  <p className="text-sm font-semibold text-glam-rose">Bem-vinda ao Agenda Glam</p>
                  <h2 className="mt-1 text-2xl font-black text-glam-black">Isabela Laurent</h2>
                  <p className="text-sm text-glam-black/60">Studio Maison Glow</p>
                </div>
              </div>
              <nav className="grid gap-2" aria-label="Menu principal">
                {GlamContent.menuItems().map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.label}
                      type="button"
                      whileHover={{ x: -4, scale: 1.01 }}
                      whileTap={{ scale: 0.985 }}
                      className="group flex min-h-14 items-center gap-3 rounded-lg border border-white/70 bg-white/58 px-4 text-left font-bold text-glam-black shadow-glam-soft outline-none transition hover:bg-white/85 hover:shadow-glam focus-visible:ring-4 focus-visible:ring-glam-lilac/40"
                      onClick={() => this.#handleMenuAction(item)}
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-glam-blush to-white text-glam-rose transition group-hover:shadow-[0_0_24px_rgba(233,111,151,.26)]">
                        <Icon />
                      </span>
                      {item.label}
                    </motion.button>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    );
  }

  #handleMenuAction(item) {
    if (item.action === 'home') {
      window.location.hash = 'home';
    }

    this.props.onMenuAction?.(item.label);
    this.props.onClose?.();
  }

  #syncOpenState() {
    if (this.props.isOpen) {
      this.#lockBody();
      document.addEventListener('keydown', this.#onKeyDown);
      return;
    }

    this.#unlockBody();
  }

  #lockBody() {
    if (document.body.style.overflow === 'hidden') return;
    this.#previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  #unlockBody() {
    document.removeEventListener('keydown', this.#onKeyDown);
    document.body.style.overflow = this.#previousOverflow;
  }
}

export default Sidebar;
