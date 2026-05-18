class FirebaseAccessGuard {
  #allowFirebase;

  constructor(options = {}) {
    this.#allowFirebase = Boolean(options.allowFirebase);
  }

  assertCanInitialize() {
    if (!this.#allowFirebase) {
      throw new Error('Firebase bloqueado pelas regras DELIMA. Use Supabase ou libere explicitamente após revisão.');
    }

    return true;
  }
}

module.exports = { FirebaseAccessGuard };
