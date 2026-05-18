import React from 'react';
import { motion } from 'framer-motion';

class Loader extends React.Component {
  render() {
    return (
      <div className="grid min-h-screen place-items-center bg-glam-ice">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glam-card rounded-lg p-8 text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="mx-auto h-14 w-14 rounded-full border-4 border-glam-blush border-t-glam-rose"
          />
          <p className="mt-5 font-black text-glam-black">Preparando Agenda Glam</p>
          <p className="mt-1 text-sm text-glam-black/55">carregando experiência premium</p>
        </motion.div>
      </div>
    );
  }
}

export default Loader;
