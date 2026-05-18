import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

class Toast extends React.Component {
  render() {
    const { message } = this.props;

    return (
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 16, x: '-50%' }}
            className="fixed bottom-5 left-1/2 z-30 flex max-w-[calc(100%-32px)] items-center gap-3 rounded-lg border border-white/70 bg-white/82 px-4 py-3 text-sm font-bold text-glam-black shadow-glam backdrop-blur-xl"
            role="status"
            aria-live="polite"
          >
            <FiStar className="shrink-0 text-glam-rose" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
}

export default Toast;
