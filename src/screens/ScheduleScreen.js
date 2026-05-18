class ScheduleScreen extends BaseComponent {
  render() {
    const services = this.service.getServices();

    return `
      <section class="screen active-screen">
        <header class="screen-top">
          <div>
            <p class="eyebrow">Agendamento</p>
            <h1>Reserve seu momento</h1>
          </div>
        </header>
        <form class="glass-panel schedule-panel" id="schedule-form">
          <label>
            <span>Serviço</span>
            <select name="serviceId">
              ${services.map((service) => `
                <option value="${this.safe(service.id)}" data-professional="${this.safe(service.professionalId)}">
                  ${this.safe(service.name)} · ${this.safe(service.duration)} · ${this.safe(service.price)}
                </option>
              `).join('')}
            </select>
          </label>
          <div class="form-grid">
            <label>
              <span>Data</span>
              <input type="date" name="date" value="2026-05-18" required>
            </label>
            <label>
              <span>Hora</span>
              <input type="time" name="time" value="14:30" required>
            </label>
          </div>
          <button class="primary-button" type="submit">Confirmar horário</button>
        </form>
        <section class="availability-strip" aria-label="Horários em destaque">
          <button type="button">Hoje · 16:20</button>
          <button type="button">Amanhã · 10:00</button>
          <button type="button">Sex · 18:30</button>
        </section>
      </section>
    `;
  }

  bind(container) {
    container.querySelector('#schedule-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const select = event.target.serviceId;
      const option = select.options[select.selectedIndex];
      const appointment = this.service.scheduleAppointment({
        serviceId: select.value,
        professionalId: option.dataset.professional,
        date: event.target.date.value,
        time: event.target.time.value
      });

      this.modal.open('Horário confirmado', `
        <p class="success-copy">${this.safe(appointment.serviceName)} foi reservado para ${this.safe(appointment.date)} às ${this.safe(appointment.time)}.</p>
      `);
    });
  }
}

if (typeof window !== 'undefined') {
  window.ScheduleScreen = ScheduleScreen;
}
