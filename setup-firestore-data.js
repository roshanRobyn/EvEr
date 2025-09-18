const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
// You'll need to download the service account key from Firebase Console
const serviceAccount = require('./firebase-service-account-key.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: 'evei-605f1'
});

const db = admin.firestore();

async function setupFirestoreCollections() {
  console.log('🔥 Setting up Firestore collections...');

  try {
    // 1. Create Users collection with sample admin user
    console.log('📝 Creating users collection...');
    await db.collection('users').doc('admin-user-id').set({
      email: 'admin@evei.com',
      displayName: 'Admin User',
      role: 'admin',
      clubIds: [],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      lastLoginAt: admin.firestore.FieldValue.serverTimestamp(),
      authProvider: 'email'
    });

    await db.collection('users').doc('club-lead-id').set({
      email: 'clublead@evei.com',
      displayName: 'Club Lead',
      role: 'club_lead',
      clubIds: ['tech-club-id'],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      lastLoginAt: admin.firestore.FieldValue.serverTimestamp(),
      authProvider: 'email'
    });

    await db.collection('users').doc('student-user-id').set({
      email: 'student@evei.com',
      displayName: 'Student User',
      role: 'student',
      clubIds: [],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      lastLoginAt: admin.firestore.FieldValue.serverTimestamp(),
      authProvider: 'email'
    });

    // 2. Create Clubs collection
    console.log('🏛️ Creating clubs collection...');
    await db.collection('clubs').doc('tech-club-id').set({
      name: 'Technology Club',
      description: 'A club for technology enthusiasts and programmers',
      leadIds: ['club-lead-id'],
      memberCount: 25,
      isActive: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    await db.collection('clubs').doc('sports-club-id').set({
      name: 'Sports Club',
      description: 'Sports and fitness activities for all students',
      leadIds: ['club-lead-id'],
      memberCount: 40,
      isActive: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    // 3. Create Events collection
    console.log('📅 Creating events collection...');
    const futureDate1 = new Date();
    futureDate1.setDate(futureDate1.getDate() + 7); // 1 week from now

    const futureDate2 = new Date();
    futureDate2.setDate(futureDate2.getDate() + 14); // 2 weeks from now

    await db.collection('events').doc('ai-workshop-event').set({
      event_name: 'AI & Machine Learning Workshop',
      description: 'Learn the fundamentals of AI and machine learning with hands-on projects',
      venue: 'Computer Lab A',
      date: admin.firestore.Timestamp.fromDate(futureDate1),
      time: '14:00',
      type_of_event: 'workshop',
      status: 'published',
      maxRegistrations: 50,
      currentRegistrationsCount: 12,
      clubId: 'tech-club-id',
      organizer: {
        userId: 'club-lead-id',
        name: 'Club Lead'
      },
      hashtags: ['AI', 'MachineLearning', 'Technology', 'Workshop'],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    await db.collection('events').doc('sports-tournament').set({
      event_name: 'Inter-College Sports Tournament',
      description: 'Annual sports tournament featuring multiple games and competitions',
      venue: 'Sports Complex',
      date: admin.firestore.Timestamp.fromDate(futureDate2),
      time: '09:00',
      type_of_event: 'sports',
      status: 'published',
      maxRegistrations: 100,
      currentRegistrationsCount: 35,
      clubId: 'sports-club-id',
      organizer: {
        userId: 'club-lead-id',
        name: 'Club Lead'
      },
      hashtags: ['Sports', 'Tournament', 'Competition'],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    await db.collection('events').doc('coding-hackathon').set({
      event_name: '24-Hour Coding Hackathon',
      description: 'Build innovative solutions in 24 hours. Prizes for top 3 teams!',
      venue: 'Innovation Hub',
      date: admin.firestore.Timestamp.fromDate(new Date(Date.now() + 21 * 24 * 60 * 60 * 1000)), // 3 weeks
      time: '18:00',
      type_of_event: 'technical',
      status: 'published',
      maxRegistrations: 80,
      currentRegistrationsCount: 23,
      clubId: 'tech-club-id',
      organizer: {
        userId: 'club-lead-id',
        name: 'Club Lead'
      },
      hashtags: ['Coding', 'Hackathon', 'Programming', 'Innovation'],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    // Add an active event happening today
    const today = new Date();
    today.setHours(14, 0, 0, 0); // 2:00 PM today
    
    await db.collection('events').doc('tech-summit-active').set({
      title: 'Tech Innovation Summit 2025',
      description: 'Explore the latest trends in technology and innovation. Network with industry leaders and discover cutting-edge solutions.',
      venue: 'Main Auditorium',
      date: admin.firestore.Timestamp.fromDate(today),
      capacity: 50,
      category: 'professional',
      tags: ['Technology', 'Innovation', 'Networking', 'Summit'],
      registrationDeadline: admin.firestore.Timestamp.fromDate(new Date(today.getTime() - 24 * 60 * 60 * 1000)), // Yesterday
      images: [],
      organizer: {
        userId: 'club-lead-id',
        name: 'Club Lead',
        email: 'clublead@evei.com'
      },
      status: 'published',
      registrationCount: 45,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      isActive: true // Mark as currently active
    });

    // 4. Create Registrations collection
    console.log('📋 Creating registrations collection...');
    await db.collection('registrations').doc('reg-1').set({
      eventId: 'ai-workshop-event',
      userId: 'student-user-id',
      userName: 'Student User',
      userEmail: 'student@evei.com',
      registeredAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'registered',
      qrCodeData: JSON.stringify({ 
        eventId: 'ai-workshop-event', 
        userId: 'student-user-id', 
        timestamp: Date.now() 
      })
    });

    await db.collection('registrations').doc('reg-2').set({
      eventId: 'sports-tournament',
      userId: 'student-user-id',
      userName: 'Student User',
      userEmail: 'student@evei.com',
      registeredAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'registered',
      qrCodeData: JSON.stringify({ 
        eventId: 'sports-tournament', 
        userId: 'student-user-id', 
        timestamp: Date.now() 
      })
    });

    // Add registrations for the active event
    await db.collection('registrations').doc('reg-active-1').set({
      eventId: 'tech-summit-active',
      userId: 'student-user-id',
      userName: 'John Doe',
      userEmail: 'john@example.com',
      registeredAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'attended',
      qrCodeData: JSON.stringify({ 
        eventId: 'tech-summit-active', 
        userId: 'user1', 
        timestamp: Date.now() 
      })
    });

    await db.collection('registrations').doc('reg-active-2').set({
      eventId: 'tech-summit-active',
      userId: 'user2',
      userName: 'Jane Smith',
      userEmail: 'jane@example.com',
      registeredAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'registered',
      qrCodeData: JSON.stringify({ 
        eventId: 'tech-summit-active', 
        userId: 'user2', 
        timestamp: Date.now() 
      })
    });

    await db.collection('registrations').doc('reg-active-3').set({
      eventId: 'tech-summit-active',
      userId: 'user3',
      userName: 'Mike Johnson',
      userEmail: 'mike@example.com',
      registeredAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'attended',
      qrCodeData: JSON.stringify({ 
        eventId: 'tech-summit-active', 
        userId: 'user3', 
        timestamp: Date.now() 
      })
    });

    // Add attendance records for the active event
    await db.collection('attendance').doc('att-1').set({
      eventId: 'tech-summit-active',
      userId: 'user1',
      checkedInAt: admin.firestore.FieldValue.serverTimestamp(),
      method: 'qr_scan'
    });

    await db.collection('attendance').doc('att-2').set({
      eventId: 'tech-summit-active',
      userId: 'user3',
      checkedInAt: admin.firestore.FieldValue.serverTimestamp(),
      method: 'qr_scan'
    });

    // 5. Create Onboarding Tokens collection
    console.log('🎫 Creating onboarding_tokens collection...');
    await db.collection('onboarding_tokens').doc('token-1').set({
      token: 'TECH-CLUB-2024-001',
      clubName: 'Technology Club',
      clubId: 'tech-club-id',
      createdBy: 'admin-user-id',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      expiresAt: admin.firestore.Timestamp.fromDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)), // 30 days
      isUsed: false,
      maxUses: 1
    });

    await db.collection('onboarding_tokens').doc('token-2').set({
      token: 'SPORTS-CLUB-2024-001',
      clubName: 'Sports Club',
      clubId: 'sports-club-id',
      createdBy: 'admin-user-id',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      expiresAt: admin.firestore.Timestamp.fromDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)), // 30 days
      isUsed: false,
      maxUses: 1
    });

    // 6. Create Admin Logs collection (optional)
    console.log('📊 Creating admin_logs collection...');
    await db.collection('admin_logs').doc('log-1').set({
      action: 'database_initialization',
      performedBy: 'system',
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      details: {
        message: 'Initial database setup completed',
        collections_created: ['users', 'clubs', 'events', 'registrations', 'onboarding_tokens']
      }
    });

    console.log('✅ All Firestore collections created successfully!');
    console.log('\n📋 Summary:');
    console.log('- Users: 3 sample users (admin, club_lead, student)');
    console.log('- Clubs: 2 clubs (Technology, Sports)');
    console.log('- Events: 3 events (AI Workshop, Sports Tournament, Hackathon)');
    console.log('- Registrations: 2 sample registrations');
    console.log('- Onboarding Tokens: 2 tokens for club leads');
    console.log('- Admin Logs: 1 initialization log');
    console.log('\n🚀 Your app is ready to use!');

  } catch (error) {
    console.error('❌ Error setting up collections:', error);
  } finally {
    process.exit(0);
  }
}

// Run the setup
setupFirestoreCollections();