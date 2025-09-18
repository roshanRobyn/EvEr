// Firebase configuration using compat mode (more reliable for React Native)
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAidWV42yXI0HZV0cTsihrHh8UIZ_2Fkng",
  authDomain: "evei-605f1.firebaseapp.com",
  projectId: "evei-605f1",
  storageBucket: "evei-605f1.firebasestorage.app",
  messagingSenderId: "914798786081",
  appId: "1:914798786081:web:122daef92208c7153d1560"
};

// Initialize Firebase
let app;
let db;
let auth;

try {
  if (!firebase.apps.length) {
    app = firebase.initializeApp(firebaseConfig);
  } else {
    app = firebase.app();
  }
  
  db = firebase.firestore();
  auth = firebase.auth();
  
  console.log('🔥 Firebase (compat mode) initialized successfully');
  
} catch (error) {
  console.error('❌ Firebase compat initialization failed:', error);
  app = null;
  db = null;
  auth = null;
}

// Collection names constants
export const COLLECTIONS = {
  USERS: 'users',
  CLUBS: 'clubs', 
  EVENTS: 'events',
  REGISTRATIONS: 'registrations',
  ONBOARDING_TOKENS: 'onboarding_tokens'
};

// Firebase Functions URLs (if using cloud functions)
export const FUNCTIONS_BASE_URL = 'https://us-central1-evei-605f1.cloudfunctions.net';

export const FUNCTIONS = {
  API: `${FUNCTIONS_BASE_URL}/api`,
  GET_EVENTS: `${FUNCTIONS_BASE_URL}/getEvents`,
  REGISTER_FOR_EVENT: `${FUNCTIONS_BASE_URL}/registerForEvent`,
  HEALTH_CHECK: `${FUNCTIONS_BASE_URL}/healthCheck`
};

// Export Firebase instances (may be null if initialization failed)
export { db, auth };
export default app;

// Export a function to check if Firebase is ready
export const isFirebaseReady = () => {
  return !!(app && db && auth);
};

// Export configuration for debugging
export { firebaseConfig };