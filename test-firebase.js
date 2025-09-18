// Simple Firebase test script
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyAidWV42yXI0HZV0cTsihrHh8UIZ_2Fkng",
  authDomain: "evei-605f1.firebaseapp.com",
  databaseURL: "https://evei-605f1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "evei-605f1",
  storageBucket: "evei-605f1.firebasestorage.app",
  messagingSenderId: "914798786081",
  appId: "1:914798786081:web:122daef92208c7153d1560",
  measurementId: "G-70D6H7KVFB"
};

console.log('Testing Firebase configuration...');
console.log('Config:', firebaseConfig);

try {
  const app = initializeApp(firebaseConfig);
  console.log('✅ Firebase app initialized successfully');
  console.log('App name:', app.name);
  console.log('App options:', app.options);
} catch (error) {
  console.error('❌ Firebase initialization failed:', error);
  console.error('Error code:', error.code);
  console.error('Error message:', error.message);
}