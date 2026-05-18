import React from 'react';
import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Hero from '../components/Hero.jsx';
import UpcomingClients from '../components/UpcomingClients.jsx';
import ClientSchedule from '../components/ClientSchedule.jsx';
import Features from '../components/Features.jsx';
import Footer from '../components/Footer.jsx';
import Toast from '../components/Toast.jsx';

class Home extends React.Component {
  state = {
    isMenuOpen: false,
    toastMessage: ''
  };

  #toastTimer = null;

  componentWillUnmount() {
    this.#clearToastTimer();
  }

  render() {
    return (
      <>
        <Header isMenuOpen={this.state.isMenuOpen} onToggleMenu={() => this.#toggleMenu()} />
        <Sidebar
          isOpen={this.state.isMenuOpen}
          onAvatarUploaded={() => this.#showToast('Foto pronta para preview local.')}
          onClose={() => this.#closeMenu()}
          onMenuAction={(label) => this.#showToast(`${label} preparado para a proxima etapa.`)}
        />
        <main>
          <Hero
            onDemoCta={() => this.#showToast('Demonstração aberta no mockup do produto.')}
            onPrimaryCta={() => this.#showToast('Fluxo de cadastro premium preparado.')}
          />
          <UpcomingClients />
          <ClientSchedule />
          <Features />
        </main>
        <Footer />
        <Toast message={this.state.toastMessage} />
      </>
    );
  }

  #toggleMenu() {
    this.setState((state) => ({ isMenuOpen: !state.isMenuOpen }));
  }

  #closeMenu() {
    this.setState({ isMenuOpen: false });
  }

  #showToast(message) {
    this.#clearToastTimer();
    this.setState({ toastMessage: message });
    this.#toastTimer = window.setTimeout(() => {
      this.setState({ toastMessage: '' });
    }, 3200);
  }

  #clearToastTimer() {
    if (this.#toastTimer) {
      window.clearTimeout(this.#toastTimer);
      this.#toastTimer = null;
    }
  }
}

export default Home;
