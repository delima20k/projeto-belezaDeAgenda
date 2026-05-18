import React from 'react';
import { FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';
import GlamContent from '../assets/glamContent.js';

class Footer extends React.Component {
  render() {
    return (
      <footer className="border-t border-white/70 bg-white/52 py-10 backdrop-blur-xl">
        <div className="glam-container grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-glam-rose to-glam-lilac text-sm font-black text-white">AG</span>
              <strong className="text-xl font-black text-glam-black">Agenda Glam</strong>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-6 text-glam-black/58">
              Plataforma premium para salões femininos que querem agenda, clientes e crescimento com sofisticação.
            </p>
          </div>
          <div className="grid gap-5">
            <nav className="grid gap-3 text-sm font-bold text-glam-black/70 sm:grid-flow-col sm:items-center" aria-label="Links rápidos">
              {GlamContent.footerLinks().map((link) => (
                <a key={link.label} href={link.href} className="transition hover:text-glam-rose">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex gap-3 text-lg text-glam-rose md:justify-end">
              <a href="#instagram" aria-label="Instagram" className="transition hover:-translate-y-0.5 hover:text-glam-black"><FiInstagram /></a>
              <a href="#twitter" aria-label="Twitter" className="transition hover:-translate-y-0.5 hover:text-glam-black"><FiTwitter /></a>
              <a href="#linkedin" aria-label="LinkedIn" className="transition hover:-translate-y-0.5 hover:text-glam-black"><FiLinkedin /></a>
            </div>
          </div>
          <p className="text-xs font-semibold text-glam-black/45 md:col-span-2">© 2026 Agenda Glam. Todos os direitos reservados.</p>
        </div>
      </footer>
    );
  }
}

export default Footer;
