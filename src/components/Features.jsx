import React from 'react';
import { motion } from 'framer-motion';
import GlamContent from '../assets/glamContent.js';
import MotionPresets from '../animations/motionPresets.js';

class Features extends React.Component {
  render() {
    return (
      <section id="features" className="py-20">
        <div className="glam-container">
          <motion.div {...MotionPresets.fadeUp()} className="max-w-2xl">
            <p className="text-sm font-black uppercase text-glam-rose">Diferenciais</p>
            <h2 className="mt-3 text-4xl font-black text-glam-black sm:text-5xl">Tudo que uma agenda premium precisa entregar.</h2>
          </motion.div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GlamContent.features().map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  {...MotionPresets.fadeUp(index * 0.04)}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="glam-card rounded-lg p-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-glam-blush to-white text-xl text-glam-rose shadow-glam-soft">
                    <Icon />
                  </span>
                  <h3 className="mt-5 text-xl font-black text-glam-black">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-glam-black/62">{feature.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
}

export default Features;
