import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FirebaseClientService from '../services/FirebaseClientService.js';
import ImageUploadPolicy from '../services/ImageUploadPolicy.mjs';

const STATUS_CONFIG = {
  in_progress: { label: 'Em atendimento', bg: 'bg-glam-rose/15',    text: 'text-glam-rose',  dot: 'bg-glam-rose'  },
  confirmed:   { label: 'Confirmado',     bg: 'bg-glam-lilac/15',   text: 'text-glam-lilac', dot: 'bg-glam-lilac' },
  completed:   { label: 'Concluído',      bg: 'bg-glam-gold/15',    text: 'text-glam-gold',  dot: 'bg-glam-gold'  },
  cancelled:   { label: 'Cancelado',      bg: 'bg-glam-black/10',   text: 'text-glam-black/50', dot: 'bg-glam-black/30' },
};

const INITIALS_COLORS = [
  'from-glam-rose to-glam-lilac',
  'from-glam-lilac to-glam-blush',
  'from-glam-gold to-glam-rose',
  'from-glam-blush to-glam-lilac',
];

class UpcomingClients extends React.Component {
  #service = FirebaseClientService.getInstance();
  #policy  = new ImageUploadPolicy();

  state = {
    appointments: [],
    loading: true,
  };

  componentDidMount() {
    this.#load();
  }

  async #load() {
    try {
      const data = await this.#service.getUpcomingAppointments();
      this.setState({ appointments: data, loading: false });
    } catch {
      this.setState({ loading: false });
    }
  }

  #formatTime(iso) {
    if (!iso) return '--:--';
    const d = new Date(iso);
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  #gradientForIndex(i) {
    return INITIALS_COLORS[i % INITIALS_COLORS.length];
  }

  render() {
    const { appointments, loading } = this.state;
    const visible = appointments.filter((a) => a.status !== 'cancelled');

    return (
      <section className="py-12 overflow-hidden" aria-label="Clientes agendados">
        <div className="glam-container">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-glam-rose mb-1">Agenda do dia</p>
              <h2 className="text-2xl font-black text-glam-black">Upcoming Clients</h2>
            </div>
            <span className="text-sm font-semibold text-glam-black/45">
              {visible.length} cliente{visible.length !== 1 ? 's' : ''}
            </span>
          </div>

          {loading && this.#renderSkeletons()}

          {!loading && visible.length === 0 && (
            <p className="text-sm text-glam-black/40 text-center py-10">
              Nenhum cliente agendado para hoje.
            </p>
          )}

          {!loading && visible.length > 0 && (
            <div
              className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: 'none' }}
            >
              <AnimatePresence initial={false}>
                {visible.map((appt, i) => this.#renderCard(appt, i))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    );
  }

  #renderCard(appt, i) {
    const cfg = STATUS_CONFIG[appt.status] ?? STATUS_CONFIG.confirmed;

    return (
      <motion.article
        key={appt.id}
        layout
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.48, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -4, scale: 1.02 }}
        className="snap-start flex-shrink-0 w-52 rounded-2xl border border-white/70 bg-white/80 backdrop-blur-xl p-4 cursor-default"
        style={{ boxShadow: '0 8px 32px rgba(233,111,151,0.10)' }}
      >
        {/* Avatar */}
        <div className="flex items-center gap-3 mb-3">
          {appt.avatarUrl
            ? (
              <img
                src={appt.avatarUrl}
                alt={appt.clientName}
                className="h-11 w-11 rounded-full object-cover ring-2 ring-glam-blush"
              />
            )
            : (
              <div
                className={`h-11 w-11 rounded-full bg-gradient-to-br ${this.#gradientForIndex(i)} flex items-center justify-center text-white text-sm font-black ring-2 ring-white`}
              >
                {appt.initials ?? appt.clientName?.slice(0, 2).toUpperCase() ?? '??'}
              </div>
            )
          }
          <div className="min-w-0">
            <p className="text-sm font-bold text-glam-black truncate">{appt.clientName}</p>
            <p className="text-xs text-glam-black/50 font-semibold">{this.#formatTime(appt.scheduledAt)}</p>
          </div>
        </div>

        {/* Serviço */}
        <p className="text-xs text-glam-black/60 mb-3 truncate">{appt.service}</p>

        {/* Status */}
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${cfg.bg} ${cfg.text}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
          {cfg.label}
        </span>
      </motion.article>
    );
  }

  #renderSkeletons() {
    return (
      <div className="flex gap-4 overflow-hidden">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex-shrink-0 w-52 h-36 rounded-2xl bg-glam-blush/30 animate-pulse"
          />
        ))}
      </div>
    );
  }
}

export default UpcomingClients;
