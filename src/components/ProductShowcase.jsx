import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import GlamContent from '../assets/glamContent.js';
import studioBlush from '../assets/visuals/studio-blush.svg';
import studioPeach from '../assets/visuals/studio-peach.svg';
import MotionPresets from '../animations/motionPresets.js';

class ProductShowcase extends React.Component {
  render() {
    return (
      <section id="demo" className="relative py-16 sm:py-20">
        <div className="glam-container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div {...MotionPresets.fadeUp()} className="grid gap-4">
            <p className="text-sm font-black uppercase text-glam-rose">Produto</p>
            <h2 className="text-4xl font-black leading-tight text-glam-black sm:text-5xl">
              Uma operação bonita por fora e objetiva por dentro.
            </h2>
            <p className="max-w-xl leading-7 text-glam-black/64">
              Cada fluxo foi desenhado para a rotina real de uma profissional: agenda, ficha da cliente,
              receita prevista e lembretes sem excesso de telas.
            </p>
            <div className="grid gap-3 pt-3">
              {GlamContent.productCards().map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.article
                    key={card.title}
                    {...MotionPresets.fadeUp(index * 0.04)}
                    whileHover={{ y: -3 }}
                    className="glam-card rounded-lg p-5"
                  >
                    <div className="flex gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-glam-rose to-glam-lilac text-lg text-white shadow-glam-soft">
                        <Icon />
                      </span>
                      <div>
                        <h3 className="font-black text-glam-black">{card.title}</h3>
                        <p className="mt-1 leading-6 text-glam-black/62">{card.description}</p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>

          <motion.div {...MotionPresets.fadeUp(0.12)} className="showcase-panel rounded-lg p-4 sm:p-5">
            <div className="grid gap-4 md:grid-cols-[1fr_0.86fr]">
              <div className="showcase-screen rounded-lg bg-glam-black p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/55">Hoje</p>
                    <h3 className="text-xl font-black">Agenda inteligente</h3>
                  </div>
                  <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-bold text-glam-blush">ao vivo</span>
                </div>
                <div className="mt-6 grid gap-3">
                  {GlamContent.appointments().map((item) => (
                    <div key={item.service} className="rounded-lg bg-white/10 p-4 backdrop-blur-xl">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <strong>{item.service}</strong>
                          <p className="mt-1 text-sm text-white/56">{item.client}</p>
                        </div>
                        <span className="text-sm font-bold text-glam-blush">{item.time}</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-white/10">
                        <div className="h-2 rounded-full bg-gradient-to-r from-glam-rose to-glam-gold" style={{ width: `${item.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                <img src={studioBlush} alt="Moodboard visual de salão feminino premium" className="h-48 w-full rounded-lg object-cover shadow-glam-soft md:h-full" loading="lazy" />
                <div className="rounded-lg border border-white/68 bg-white/72 p-4 shadow-glam-soft backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-glam-gold/24 text-glam-black">
                      <FiCheckCircle />
                    </span>
                    <FiArrowUpRight className="text-glam-rose" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-glam-black/52">Receita prevista</p>
                  <strong className="mt-1 block text-3xl font-black text-glam-black">R$ 8.420</strong>
                  <p className="mt-2 text-sm leading-6 text-glam-black/58">Projeção semanal com serviços campeões em destaque.</p>
                </div>
              </div>
            </div>
            <img src={studioPeach} alt="" className="sr-only" loading="lazy" />
          </motion.div>
        </div>
      </section>
    );
  }
}

export default ProductShowcase;
