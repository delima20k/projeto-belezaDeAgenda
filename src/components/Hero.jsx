import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiPlay } from 'react-icons/fi';
import GlamContent from '../assets/glamContent.js';
import studioAurora from '../assets/visuals/studio-aurora.svg';
import MotionPresets from '../animations/motionPresets.js';

class Hero extends React.Component {
  render() {
    const { onDemoCta, onPrimaryCta } = this.props;

    return (
      <section id="home" className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32">
        <div className="absolute inset-0 -z-20 bg-glam-black">
          <img
            src={studioAurora}
            alt=""
            className="h-full w-full object-cover opacity-80"
            loading="eager"
            aria-hidden="true"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(23,17,20,.88)_0%,rgba(23,17,20,.54)_48%,rgba(251,248,249,.18)_100%)] bg-no-repeat" />
        <div className="hair-strand left-[-72px] top-24 opacity-70" />
        <div className="hair-strand right-[-40px] top-36 scale-75 opacity-55" />

        <div className="glam-container flex min-h-[86svh] flex-col justify-end gap-8">
          <motion.div {...MotionPresets.fadeUp()} className="max-w-3xl pb-2 text-white">
            <span className="inline-flex rounded-full border border-white/24 bg-white/16 px-4 py-2 text-sm font-bold text-white shadow-glam-soft backdrop-blur-xl">
              SaaS premium para cabeleireiras femininas
            </span>
            <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[.95] text-white sm:text-6xl lg:text-7xl">
              Transforme seu salão em uma experiência premium
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78">
              Simplifique agendamentos, organize clientes e aumente sua produtividade.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#demo"
                onClick={onPrimaryCta}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-white px-6 font-bold text-glam-black shadow-glam"
              >
                Começar Agora <FiArrowRight />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#demo"
                onClick={onDemoCta}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg border border-white/34 bg-white/14 px-6 font-bold text-white shadow-glam-soft backdrop-blur-xl"
              >
                <FiPlay /> Ver Demonstração
              </motion.a>
            </div>
          </motion.div>

          <motion.div {...MotionPresets.fadeUp(0.1)} className="grid gap-3 md:grid-cols-[1fr_22rem] md:items-end">
            <div className="grid grid-cols-3 gap-3">
              {GlamContent.stats().map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/20 bg-white/14 p-4 text-white shadow-glam-soft backdrop-blur-xl">
                  <strong className="block text-2xl font-black">{stat.value}</strong>
                  <span className="text-xs font-semibold text-white/64">{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-white/22 bg-white/16 p-4 text-white shadow-glam-soft backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-glam-gold/90 text-glam-black">
                  <FiCheckCircle />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white/58">Agenda de hoje</p>
                  <p className="font-black">3 horários premium confirmados</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }
}

export default Hero;
