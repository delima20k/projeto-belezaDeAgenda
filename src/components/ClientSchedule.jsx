import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiX, FiClock, FiChevronLeft, FiChevronRight, FiPlus } from 'react-icons/fi';
import FirebaseClientService from '../services/FirebaseClientService.js';

const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril',
  'Maio', 'Junho', 'Julho', 'Agosto',
  'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const STATUS_COLORS = {
  confirmed:   'bg-glam-lilac',
  in_progress: 'bg-glam-rose',
  completed:   'bg-glam-gold',
  cancelled:   'bg-glam-black/20',
};

class ClientSchedule extends React.Component {
  #service = FirebaseClientService.getInstance();

  state = {
    selectedMonth: null,
    selectedDay:   null,
    appointments:  [],
    dayModal:      false,
    year:          new Date().getFullYear(),
  };

  async #openMonth(monthIndex) {
    const { year } = this.state;
    try {
      const data = await this.#service.getMonthAppointments('default', year, monthIndex);
      this.setState({ selectedMonth: monthIndex, appointments: data, selectedDay: null, dayModal: false });
    } catch {
      this.setState({ selectedMonth: monthIndex, appointments: [], selectedDay: null, dayModal: false });
    }
  }

  #closeMonth() {
    this.setState({ selectedMonth: null, appointments: [], selectedDay: null, dayModal: false });
  }

  #openDay(day) {
    this.setState({ selectedDay: day, dayModal: true });
  }

  #closeDay() {
    this.setState({ selectedDay: null, dayModal: false });
  }

  #getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }

  #getFirstWeekday(year, month) {
    return new Date(year, month, 1).getDay();
  }

  #appointmentsForDay(day) {
    const { selectedMonth, year, appointments } = this.state;
    return appointments.filter((a) => {
      const d = new Date(a.scheduledAt?.seconds ? a.scheduledAt.seconds * 1000 : a.scheduledAt);
      return (
        d.getFullYear() === year &&
        d.getMonth() === selectedMonth &&
        d.getDate() === day
      );
    });
  }

  #monthAppointmentCount(monthIndex) {
    // displayed before loading — show dash
    const { selectedMonth, appointments } = this.state;
    if (selectedMonth !== monthIndex) return null;
    return appointments.length;
  }

  #formatTime(raw) {
    if (!raw) return '--:--';
    const d = new Date(raw?.seconds ? raw.seconds * 1000 : raw);
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  render() {
    const { selectedMonth, year } = this.state;

    return (
      <section id="schedule" className="py-16 bg-glam-ice relative overflow-hidden" aria-label="Calendário de agendamentos">
        {/* Background decorativo */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-glam-lilac/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-glam-blush/20 blur-3xl" />
        </div>

        <div className="glam-container relative">
          {/* Header da section */}
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-widest uppercase text-glam-rose mb-2">Agenda</p>
            <h2 className="text-3xl md:text-4xl font-black text-glam-black mb-3">
              Client Schedule
            </h2>
            <p className="text-glam-black/55 text-base max-w-lg mx-auto">
              Gerencie todos os agendamentos com elegância — clique em um mês para abrir a agenda.
            </p>
          </div>

          {/* Grid de meses */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {MONTHS.map((name, i) => this.#renderMonthCard(name, i))}
          </div>

          {/* Livro aberto (day view) */}
          <AnimatePresence>
            {selectedMonth !== null && this.#renderBookView()}
          </AnimatePresence>
        </div>

        {/* Modal de dia */}
        <AnimatePresence>
          {this.state.dayModal && this.#renderDayModal()}
        </AnimatePresence>
      </section>
    );
  }

  #renderMonthCard(name, i) {
    const { selectedMonth } = this.state;
    const isSelected = selectedMonth === i;
    const now = new Date();
    const isCurrent = i === now.getMonth() && this.state.year === now.getFullYear();
    const count = this.#monthAppointmentCount(i);

    return (
      <motion.button
        key={i}
        onClick={() => isSelected ? this.#closeMonth() : this.#openMonth(i)}
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={`
          relative rounded-2xl border p-5 text-left transition-all duration-300
          ${isSelected
            ? 'border-glam-rose bg-gradient-to-br from-glam-rose/10 to-glam-lilac/10 shadow-[0_8px_32px_rgba(233,111,151,0.22)]'
            : 'border-white/70 bg-white/70 backdrop-blur-xl hover:border-glam-blush hover:shadow-[0_8px_32px_rgba(233,111,151,0.10)]'
          }
        `}
        aria-pressed={isSelected}
        aria-label={`Abrir agenda de ${name}`}
      >
        {isCurrent && (
          <span className="absolute top-3 right-3 h-2 w-2 rounded-full bg-glam-rose animate-pulse" />
        )}
        <FiCalendar className={`mb-2 text-lg ${isSelected ? 'text-glam-rose' : 'text-glam-black/40'}`} />
        <p className={`font-black text-base ${isSelected ? 'text-glam-rose' : 'text-glam-black'}`}>{name}</p>
        <p className="text-xs text-glam-black/40 mt-1 font-semibold">
          {count !== null ? `${count} agendamento${count !== 1 ? 's' : ''}` : this.state.year}
        </p>
      </motion.button>
    );
  }

  #renderBookView() {
    const { selectedMonth, year } = this.state;
    const totalDays  = this.#getDaysInMonth(year, selectedMonth);
    const firstDay   = this.#getFirstWeekday(year, selectedMonth);
    const blanks     = Array(firstDay).fill(null);
    const days       = Array.from({ length: totalDays }, (_, i) => i + 1);

    return (
      <motion.div
        key="book"
        initial={{ opacity: 0, rotateX: -8, y: 40 }}
        animate={{ opacity: 1, rotateX: 0,  y: 0 }}
        exit={{    opacity: 0, rotateX: 8,  y: 24 }}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        style={{
          perspective: '1200px',
          transformStyle: 'preserve-3d',
          boxShadow: '0 32px 80px rgba(233,111,151,0.16), 0 0 0 1px rgba(255,255,255,0.8)',
        }}
        className="mt-8 rounded-3xl border border-white/80 bg-white/90 backdrop-blur-2xl p-6 md:p-8"
      >
        {/* Header do livro */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-black text-glam-black">{MONTHS[selectedMonth]}</h3>
            <p className="text-sm text-glam-black/45 font-semibold">{year}</p>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
              onClick={() => this.#openMonth((selectedMonth - 1 + 12) % 12)}
              className="h-9 w-9 rounded-xl border border-glam-blush/60 bg-glam-ice flex items-center justify-center text-glam-black/60 hover:text-glam-rose transition"
              aria-label="Mês anterior"
            >
              <FiChevronLeft />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
              onClick={() => this.#openMonth((selectedMonth + 1) % 12)}
              className="h-9 w-9 rounded-xl border border-glam-blush/60 bg-glam-ice flex items-center justify-center text-glam-black/60 hover:text-glam-rose transition"
              aria-label="Próximo mês"
            >
              <FiChevronRight />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
              onClick={() => this.#closeMonth()}
              className="h-9 w-9 rounded-xl border border-glam-blush/60 bg-glam-ice flex items-center justify-center text-glam-black/50 hover:text-glam-rose transition"
              aria-label="Fechar agenda"
            >
              <FiX />
            </motion.button>
          </div>
        </div>

        {/* Dias da semana */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {WEEKDAYS.map((d) => (
            <p key={d} className="text-center text-xs font-black text-glam-black/40 py-1">{d}</p>
          ))}
        </div>

        {/* Grid de dias */}
        <div className="grid grid-cols-7 gap-1">
          {blanks.map((_, i) => <div key={`b${i}`} />)}
          {days.map((day) => {
            const appts   = this.#appointmentsForDay(day);
            const isToday = day === new Date().getDate() &&
                            selectedMonth === new Date().getMonth() &&
                            year === new Date().getFullYear();

            return (
              <motion.button
                key={day}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => this.#openDay(day)}
                className={`
                  relative flex flex-col items-center rounded-xl py-2 px-1 transition
                  ${isToday
                    ? 'bg-glam-rose text-white font-black shadow-[0_4px_16px_rgba(233,111,151,0.35)]'
                    : 'hover:bg-glam-blush/30 text-glam-black font-semibold'
                  }
                `}
                aria-label={`${day} de ${MONTHS[selectedMonth]}, ${appts.length} agendamento${appts.length !== 1 ? 's' : ''}`}
              >
                <span className="text-sm">{day}</span>
                {appts.length > 0 && (
                  <div className="flex gap-0.5 mt-0.5">
                    {appts.slice(0, 3).map((a, idx) => (
                      <span
                        key={idx}
                        className={`h-1 w-1 rounded-full ${STATUS_COLORS[a.status] ?? 'bg-glam-rose'}`}
                      />
                    ))}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Botão Open Days */}
        <div className="mt-6 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => this.#openDay(new Date().getDate())}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-glam-rose to-glam-lilac px-6 py-3 text-sm font-black text-white shadow-[0_8px_24px_rgba(233,111,151,0.30)] transition hover:shadow-[0_12px_32px_rgba(233,111,151,0.40)]"
          >
            <FiClock />
            Open Days
          </motion.button>
        </div>
      </motion.div>
    );
  }

  #renderDayModal() {
    const { selectedDay, selectedMonth, year } = this.state;
    const appts = this.#appointmentsForDay(selectedDay);
    const hours = Array.from({ length: 13 }, (_, i) => i + 8); // 8h–20h

    return (
      <motion.div
        key="day-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(23,17,20,0.48)', backdropFilter: 'blur(8px)' }}
        onClick={(e) => { if (e.target === e.currentTarget) this.#closeDay(); }}
      >
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0,  scale: 1 }}
          exit={{    opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md rounded-3xl bg-white p-6 shadow-[0_32px_80px_rgba(23,17,20,0.22)]"
          style={{ maxHeight: '80vh', overflowY: 'auto' }}
        >
          {/* Header do modal */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-black text-glam-black">
                {selectedDay} de {MONTHS[selectedMonth]}
              </h3>
              <p className="text-xs text-glam-black/45 font-semibold">{year}</p>
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="h-9 w-9 rounded-xl bg-glam-rose/10 flex items-center justify-center text-glam-rose hover:bg-glam-rose/20 transition"
                aria-label="Novo agendamento"
                title="Novo agendamento"
              >
                <FiPlus />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => this.#closeDay()}
                className="h-9 w-9 rounded-xl bg-glam-black/5 flex items-center justify-center text-glam-black/50 hover:bg-glam-black/10 transition"
                aria-label="Fechar"
              >
                <FiX />
              </motion.button>
            </div>
          </div>

          {/* Linha do tempo */}
          <div className="space-y-2">
            {hours.map((h) => {
              const hour   = `${String(h).padStart(2, '0')}:00`;
              const slotAppts = appts.filter((a) => {
                const d = new Date(a.scheduledAt?.seconds ? a.scheduledAt.seconds * 1000 : a.scheduledAt);
                return d.getHours() === h;
              });

              return (
                <div key={h} className="flex gap-3 items-start min-h-[2.5rem]">
                  <span className="text-xs font-bold text-glam-black/35 w-10 pt-1 shrink-0">{hour}</span>
                  <div className="flex-1 border-t border-glam-blush/40 pt-1">
                    {slotAppts.map((a, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-glam-rose/8 border border-glam-rose/15 px-3 py-1.5 mb-1"
                      >
                        <p className="text-xs font-black text-glam-black">{a.clientName}</p>
                        <p className="text-xs text-glam-black/50">{a.service}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {appts.length === 0 && (
            <p className="text-center text-sm text-glam-black/40 py-4">Sem agendamentos neste dia.</p>
          )}
        </motion.div>
      </motion.div>
    );
  }
}

export default ClientSchedule;
