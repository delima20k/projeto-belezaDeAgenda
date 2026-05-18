import FirebaseService from './FirebaseService.js';

// TODO: substitua pelos valores do seu projeto Firebase
// Console: https://console.firebase.google.com → Configurações do projeto → Seus apps
const firebaseConfig = {
  apiKey:             import.meta.env.VITE_FIREBASE_API_KEY             || '',
  authDomain:         import.meta.env.VITE_FIREBASE_AUTH_DOMAIN         || '',
  projectId:          import.meta.env.VITE_FIREBASE_PROJECT_ID          || '',
  storageBucket:      import.meta.env.VITE_FIREBASE_STORAGE_BUCKET      || '',
  messagingSenderId:  import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId:              import.meta.env.VITE_FIREBASE_APP_ID              || '',
};

const isConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

export { firebaseConfig, isConfigured };
export default isConfigured ? FirebaseService.getInstance(firebaseConfig) : null;
