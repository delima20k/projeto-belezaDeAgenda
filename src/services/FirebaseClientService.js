import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, getDocs, Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import firebaseInstance, { isConfigured } from '../firebase/config.js';
import SocialDataService from './SocialDataService.js';

class FirebaseClientService {
  static #instance = null;

  #db;
  #storage;
  #useMock;
  #mockService;

  constructor() {
    this.#useMock = !isConfigured;
    if (!this.#useMock) {
      this.#db = firebaseInstance.db;
      this.#storage = firebaseInstance.storage;
    } else {
      this.#mockService = new SocialDataService();
    }
  }

  static getInstance() {
    if (!FirebaseClientService.#instance) {
      FirebaseClientService.#instance = new FirebaseClientService();
    }
    return FirebaseClientService.#instance;
  }

  async getUpcomingAppointments(salonId = 'default') {
    if (this.#useMock) return this.#mockAppointments();

    const q = query(
      collection(this.#db, 'appointments'),
      where('salonId', '==', salonId),
      where('status', 'in', ['confirmed', 'in_progress']),
      orderBy('scheduledAt', 'asc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  async getMonthAppointments(salonId = 'default', year, month) {
    if (this.#useMock) return this.#mockAppointments();

    const start = Timestamp.fromDate(new Date(year, month, 1));
    const end   = Timestamp.fromDate(new Date(year, month + 1, 0, 23, 59, 59));

    const q = query(
      collection(this.#db, 'appointments'),
      where('salonId', '==', salonId),
      where('scheduledAt', '>=', start),
      where('scheduledAt', '<=', end),
      orderBy('scheduledAt', 'asc'),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  async createAppointment(payload) {
    if (this.#useMock) return { id: `mock-${Date.now()}`, ...payload };

    const docRef = await addDoc(collection(this.#db, 'appointments'), {
      ...payload,
      createdAt: Timestamp.now(),
    });
    return { id: docRef.id, ...payload };
  }

  async updateAppointmentStatus(id, status) {
    if (this.#useMock) return;
    await updateDoc(doc(this.#db, 'appointments', id), { status });
  }

  async deleteAppointment(id) {
    if (this.#useMock) return;
    await updateDoc(doc(this.#db, 'appointments', id), { status: 'cancelled' });
  }

  async uploadClientAvatar(file, clientId) {
    if (this.#useMock) return URL.createObjectURL(file);

    const storageRef = ref(this.#storage, `avatars/${clientId}/${Date.now()}_${file.name}`);
    const snap = await uploadBytes(storageRef, file);
    return getDownloadURL(snap.ref);
  }

  #mockAppointments() {
    return this.#mockService.getQueueClients().map((c, i) => ({
      id: `mock-${i}`,
      clientName:  c.name,
      service:     c.service,
      scheduledAt: new Date(Date.now() + i * 30 * 60 * 1000).toISOString(),
      status:      i === 0 ? 'in_progress' : 'confirmed',
      avatarUrl:   null,
      initials:    c.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
    }));
  }
}

export default FirebaseClientService;
