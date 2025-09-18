import React, { createContext, useContext, useEffect, useState } from 'react';
import { db, COLLECTIONS } from '../config/firebase';
import { useAuth } from './AuthContext';

const EventsContext = createContext({});

export const useEvents = () => {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
};

export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [userRegistrations, setUserRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, isAuthenticated } = useAuth();

  // Fetch published events
  useEffect(() => {
    if (!db) {
      console.warn('⚠️ Firestore not initialized');
      console.log('Setting loading to false and continuing without events');
      setLoading(false);
      setEvents([]); // Set empty events array
      return;
    }

    console.log('📡 Setting up Firestore events listener...');

    try {
      const unsubscribe = db.collection('events')
        .where('status', '==', 'published')
        .orderBy('date', 'asc')
        .onSnapshot(
          (snapshot) => {
            const eventsData = snapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            }));
            setEvents(eventsData);
            setLoading(false);
            setError(null);
          },
        (error) => {
          console.error('Error fetching events:', error);
          setError('Failed to load events');
          setLoading(false);
        }
      );

      return unsubscribe;
    } catch (error) {
      console.error('Error setting up events listener:', error);
      setLoading(false);
    }
  }, []);

  // Fetch user registrations
  useEffect(() => {
    if (!isAuthenticated || !user || !db) return;

    try {
      const unsubscribe = db.collection('registrations')
        .where('userId', '==', user.uid)
        .where('status', '==', 'registered')
        .onSnapshot(
          (snapshot) => {
            const registrationsData = snapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            }));
            setUserRegistrations(registrationsData);
          },
          (error) => {
            console.error('Error setting up registrations listener:', error);
          }
        );

      return unsubscribe;
    } catch (error) {
      console.error('Error setting up registrations listener:', error);
    }
  }, [isAuthenticated, user]);

  // Search events
  const searchEvents = (query) => {
    if (!query.trim()) return events;
    
    const searchTerm = query.toLowerCase();
    return events.filter(event => 
      event.title?.toLowerCase().includes(searchTerm) ||
      event.venue?.toLowerCase().includes(searchTerm) ||
      event.description?.toLowerCase().includes(searchTerm) ||
      event.category?.toLowerCase().includes(searchTerm) ||
      event.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  };

  // Register for event
  const registerForEvent = async (eventId) => {
    if (!isAuthenticated || !user) {
      throw new Error('User must be authenticated to register');
    }

    try {
      // Check if already registered using database query
      const isAlreadyRegistered = await checkRegistrationStatus(eventId, user.uid);
      if (isAlreadyRegistered) {
        throw new Error('Already registered for this event');
      }

      // Get event details
      const eventDoc = await db.collection('events').doc(eventId).get();
      if (!eventDoc.exists) {
        throw new Error('Event not found');
      }

      const eventData = eventDoc.data();
      
      // Check if event has reached max registrations
      if (eventData.capacity && eventData.registrationCount >= eventData.capacity) {
        throw new Error('Event is full');
      }

      // Create registration
      const registrationData = {
        eventId,
        userId: user.uid,
        userName: user.displayName || user.email,
        userEmail: user.email,
        registeredAt: new Date(),
        status: 'registered',
        qrCodeData: JSON.stringify({ eventId, userId: user.uid, timestamp: Date.now() })
      };

      await db.collection('registrations').add(registrationData);

      // Update event registration count
      await db.collection('events').doc(eventId).update({
        registrationCount: (eventData.registrationCount || 0) + 1
      });

      return { success: true, qrCodeData: registrationData.qrCodeData };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  // Cancel registration
  const cancelRegistration = async (registrationId) => {
    try {
      const registrationDoc = await db.collection('registrations').doc(registrationId).get();
      if (!registrationDoc.exists) {
        throw new Error('Registration not found');
      }

      const registrationData = registrationDoc.data();
      
      // Update registration status
      await db.collection('registrations').doc(registrationId).update({
        status: 'cancelled',
        cancelledAt: new Date()
      });

      // Update event registration count
      const eventDoc = await db.collection('events').doc(registrationData.eventId).get();
      if (eventDoc.exists) {
        const eventData = eventDoc.data();
        await db.collection('events').doc(registrationData.eventId).update({
          registrationCount: Math.max(0, (eventData.registrationCount || 1) - 1)
        });
      }

      return { success: true };
    } catch (error) {
      console.error('Cancel registration error:', error);
      throw error;
    }
  };

  // Get user's registration for specific event
  const getUserRegistration = (eventId) => {
    return userRegistrations.find(reg => reg.eventId === eventId);
  };

  // Check if user is registered for event
  const isRegisteredForEvent = (eventId) => {
    return !!getUserRegistration(eventId);
  };

  // Refresh events
  const refreshEvents = async () => {
    setLoading(true);
    // The real-time listener will automatically update the events
  };

  // Get event by ID
  const getEventById = async (eventId) => {
    try {
      const eventDoc = await db.collection('events').doc(eventId).get();
      if (eventDoc.exists) {
        return { id: eventDoc.id, ...eventDoc.data() };
      }
      throw new Error('Event not found');
    } catch (error) {
      console.error('Error getting event:', error);
      throw error;
    }
  };

  // Check registration status
  const checkRegistrationStatus = async (eventId, userId) => {
    try {
      console.log('🔍 Checking registration status:', { eventId, userId });
      const snapshot = await db.collection('registrations')
        .where('eventId', '==', eventId)
        .where('userId', '==', userId)
        .where('status', '==', 'registered')
        .get();
      
      const isRegistered = !snapshot.empty;
      console.log('📋 Registration check result:', { eventId, userId, isRegistered, docsFound: snapshot.size });
      
      return isRegistered;
    } catch (error) {
      console.error('Error checking registration status:', error);
      return false;
    }
  };

  // Unregister from event
  const unregisterFromEvent = async (eventId, userId) => {
    try {
      const snapshot = await db.collection('registrations')
        .where('eventId', '==', eventId)
        .where('userId', '==', userId)
        .where('status', '==', 'registered')
        .get();
      
      if (!snapshot.empty) {
        const registrationDoc = snapshot.docs[0];
        await registrationDoc.ref.update({
          status: 'cancelled',
          cancelledAt: new Date()
        });
        
        // Update event registration count
        const eventDoc = await db.collection('events').doc(eventId).get();
        if (eventDoc.exists) {
          const eventData = eventDoc.data();
          await db.collection('events').doc(eventId).update({
            registrationCount: Math.max(0, (eventData.registrationCount || 1) - 1)
          });
        }
      }
    } catch (error) {
      console.error('Error unregistering from event:', error);
      throw error;
    }
  };

  // Get user events
  const getUserEvents = async (userId) => {
    try {
      // Get user's registrations
      const registrationsSnapshot = await db.collection('registrations')
        .where('userId', '==', userId)
        .get();
      
      const registrations = [];
      for (const doc of registrationsSnapshot.docs) {
        const regData = doc.data();
        const eventDoc = await db.collection('events').doc(regData.eventId).get();
        if (eventDoc.exists) {
          registrations.push({
            id: eventDoc.id,
            ...eventDoc.data(),
            registrationStatus: regData.status,
            registeredAt: regData.registeredAt
          });
        }
      }
      
      // Get hosted events (if user is club admin)
      const hostedSnapshot = await db.collection('events')
        .where('organizer.userId', '==', userId)
        .get();
      const hosted = hostedSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      return {
        registered: registrations.filter(e => e.registrationStatus === 'registered'),
        attended: registrations.filter(e => e.registrationStatus === 'attended'),
        hosted: hosted
      };
    } catch (error) {
      console.error('Error getting user events:', error);
      throw error;
    }
  };

  // Get event registrations
  const getEventRegistrations = async (eventId) => {
    try {
      const snapshot = await db.collection('registrations')
        .where('eventId', '==', eventId)
        .get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting event registrations:', error);
      throw error;
    }
  };

  // Record attendance
  const recordAttendance = async (eventId, userId, method = 'qr_scan') => {
    try {
      const attendanceData = {
        eventId,
        userId,
        checkedInAt: new Date(),
        method,
      };
      
      await db.collection('attendance').add(attendanceData);
      
      // Update registration status to attended
      const snapshot = await db.collection('registrations')
        .where('eventId', '==', eventId)
        .where('userId', '==', userId)
        .get();
      
      if (!snapshot.empty) {
        const registrationDoc = snapshot.docs[0];
        await registrationDoc.ref.update({
          status: 'attended',
          attendedAt: new Date(),
        });
      }
    } catch (error) {
      console.error('Error recording attendance:', error);
      throw error;
    }
  };

  // Export attendance data
  const exportAttendanceData = async (eventId, format = 'csv') => {
    try {
      // This would typically call a cloud function to generate the export
      // For now, return a placeholder URL
      return `https://example.com/export/${eventId}.${format}`;
    } catch (error) {
      console.error('Error exporting attendance data:', error);
      throw error;
    }
  };

  // Get events by category
  const getEventsByCategory = async (category) => {
    if (category === 'all') return events;
    return events.filter(event => event.category === category);
  };

  // Mock categories for now
  const categories = [
    { id: 'all', name: 'All' },
    { id: 'academic', name: 'Academic' },
    { id: 'social', name: 'Social' },
    { id: 'sports', name: 'Sports' },
    { id: 'cultural', name: 'Cultural' },
    { id: 'professional', name: 'Professional' },
  ];

  const value = {
    events,
    userRegistrations,
    categories,
    loading,
    error,
    searchEvents,
    registerForEvent,
    cancelRegistration,
    getUserRegistration,
    isRegisteredForEvent,
    refreshEvents,
    getEventById,
    checkRegistrationStatus,
    unregisterFromEvent,
    getUserEvents,
    getEventRegistrations,
    recordAttendance,
    exportAttendanceData,
    getEventsByCategory,
  };

  return (
    <EventsContext.Provider value={value}>
      {children}
    </EventsContext.Provider>
  );
};