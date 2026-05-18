const { FirebaseAccessGuard } = require('./FirebaseAccessGuard.js');

class FirebaseConfig {
  #guard;

  constructor(guard = new FirebaseAccessGuard()) {
    this.#guard = guard;
  }

  createConfig() {
    this.#guard.assertCanInitialize();

    return {
      apiKey: '',
      authDomain: '',
      projectId: '',
      storageBucket: '',
      messagingSenderId: '',
      appId: ''
    };
  }
}

module.exports = { FirebaseConfig };
