// Script to seed Firestore with initial data
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, doc, setDoc } from 'firebase/firestore';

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

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Sample events data
const sampleEvents = [
  {
    title: 'Tech Talk: AI in Modern Development',
    description: 'Join us for an exciting discussion about artificial intelligence and its applications in modern software development. Learn from industry experts and network with fellow developers.',
    date: new Date(Date.now() + 86400000), // Tomorrow
    time: '18:00',
    venue: 'Computer Science Building, Room 101',
    category: 'academic',
    status: 'published',
    registrationCount: 15,
    capacity: 50,
    organizer: {
      name: 'Computer Science Club',
      contact: '+1 (555) 123-4567',
      userId: 'cs-club-admin'
    },
    tags: ['technology', 'AI', 'programming'],
    images: [],
    requirements: ['Laptop recommended', 'Basic programming knowledge helpful'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: 'Annual Sports Day',
    description: 'Come participate in our annual sports day! Various competitions including basketball, soccer, and track events. Prizes for winners!',
    date: new Date(Date.now() + 172800000), // Day after tomorrow
    time: '09:00',
    venue: 'University Sports Complex',
    category: 'sports',
    status: 'published',
    registrationCount: 32,
    capacity: 100,
    organizer: {
      name: 'Sports Committee',
      contact: '+1 (555) 987-6543',
      userId: 'sports-admin'
    },
    tags: ['sports', 'competition', 'outdoor'],
    images: [],
    requirements: ['Sports attire required', 'Water bottle recommended'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: 'Cultural Night: International Food Festival',
    description: 'Experience flavors from around the world! Students will showcase traditional dishes from their home countries. Live music and cultural performances included.',
    date: new Date(Date.now() + 259200000), // 3 days from now
    time: '19:00',
    venue: 'Student Union Building, Main Hall',
    category: 'cultural',
    status: 'published',
    registrationCount: 8,
    capacity: 75,
    organizer: {
      name: 'International Students Association',
      contact: '+1 (555) 456-7890',
      userId: 'isa-admin'
    },
    tags: ['culture', 'food', 'international', 'music'],
    images: [],
    requirements: ['No specific requirements'],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Sample users data
const sampleUsers = [
  {
    uid: 'admin-user-1',
    email: 'admin@evei.app',
    displayName: 'Club Admin',
    role: 'club_lead',
    clubId: 'cs-club',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    uid: 'student-user-1',
    email: 'student@evei.app',
    displayName: 'Test Student',
    role: 'student',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Sample clubs data
const sampleClubs = [
  {
    id: 'cs-club',
    name: 'Computer Science Club',
    description: 'A club for computer science students and enthusiasts',
    leadUserId: 'admin-user-1',
    members: ['admin-user-1'],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

async function seedFirestore() {
  try {
    console.log('🌱 Starting Firestore seeding...');

    // Add events
    console.log('📅 Adding sample events...');
    for (const event of sampleEvents) {
      const docRef = await addDoc(collection(db, 'events'), event);
      console.log(`✅ Added event: ${event.title} (ID: ${docRef.id})`);
    }

    // Add users
    console.log('👥 Adding sample users...');
    for (const user of sampleUsers) {
      await setDoc(doc(db, 'users', user.uid), user);
      console.log(`✅ Added user: ${user.displayName} (${user.email})`);
    }

    // Add clubs
    console.log('🏛️ Adding sample clubs...');
    for (const club of sampleClubs) {
      await setDoc(doc(db, 'clubs', club.id), club);
      console.log(`✅ Added club: ${club.name}`);
    }

    console.log('🎉 Firestore seeding completed successfully!');
    console.log('');
    console.log('📱 Your app should now show real data from Firebase!');
    console.log('🔐 Test accounts:');
    console.log('   Admin: admin@evei.app / admin123');
    console.log('   Student: student@evei.app / student123');

  } catch (error) {
    console.error('❌ Error seeding Firestore:', error);
  }
}

// Run the seeding
seedFirestore();