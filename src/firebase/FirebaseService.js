import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

class FirebaseService {
  static #instance = null;

  #app;
  #db;
  #storage;
  #auth;

  constructor(config) {
    const existing = getApps();
    this.#app = existing.length ? existing[0] : initializeApp(config);
    this.#db = getFirestore(this.#app);
    this.#storage = getStorage(this.#app);
    this.#auth = getAuth(this.#app);
  }

  static getInstance(config) {
    if (!FirebaseService.#instance) {
      FirebaseService.#instance = new FirebaseService(config);
    }
    return FirebaseService.#instance;
  }

  get db() { return this.#db; }
  get storage() { return this.#storage; }
  get auth() { return this.#auth; }
}

export default FirebaseService;
