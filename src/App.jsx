import React from 'react';
import Loader from './components/Loader.jsx';
import Home from './pages/Home.jsx';

class App extends React.Component {
  state = {
    isLoading: true
  };

  #timer = null;

  componentDidMount() {
    this.#timer = window.setTimeout(() => {
      this.setState({ isLoading: false });
    }, 900);
  }

  componentWillUnmount() {
    if (this.#timer) window.clearTimeout(this.#timer);
  }

  render() {
    return (
      <div className="min-h-screen overflow-x-hidden bg-glam-ice text-glam-black">
        {this.state.isLoading ? <Loader /> : <Home />}
      </div>
    );
  }
}

export default App;
