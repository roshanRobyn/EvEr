import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db, COLLECTIONS } from '../config/firebase';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch user role and profile data
  const fetchUserData = async (firebaseUser) => {
    try {
      const userDoc = await db.collection(COLLECTIONS.USERS).doc(firebaseUser.uid).get();
      if (userDoc.exists) {
        const userData = userDoc.data();
        setUserRole(userData.role || 'student');
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || userData.displayName,
          ...userData
        });
      } else {
        // Create new user document for first-time users
        const newUserData = {
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || firebaseUser.email.split('@')[0],
          role: 'student', // Default role
          clubIds: [],
          createdAt: new Date(),
          lastLoginAt: new Date()
        };
        
        await db.collection(COLLECTIONS.USERS).doc(firebaseUser.uid).set(newUserData);
        setUserRole('student');
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          ...newUserData
        });
      }
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Error fetching user data:', error);
      setUserRole('student'); // Default fallback
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
        role: 'student'
      });
      setIsAuthenticated(true);
    }
  };

  // Monitor auth state changes
  useEffect(() => {
    let unsubscribe = null;
    
    const setupAuthListener = async () => {
      try {
        if (!auth) {
          console.warn('⚠️ Firebase Auth not initialized');
          console.log('Setting loading to false and continuing without auth');
          setLoading(false);
          return;
        }

        console.log('🔐 Setting up Firebase Auth listener...');

        unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
          try {
            if (firebaseUser) {
              await fetchUserData(firebaseUser);
            } else {
              setUser(null);
              setUserRole(null);
              setIsAuthenticated(false);
            }
          } catch (error) {
            console.error('Error in auth state change:', error);
            // Set default state on error
            setUser(null);
            setUserRole(null);
            setIsAuthenticated(false);
          } finally {
            setLoading(false);
          }
        });
      } catch (error) {
        console.error('Error setting up auth listener:', error);
        setLoading(false);
      }
    };

    setupAuthListener();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  // Login with email and password
  const login = async (email, password) => {
    try {
      if (!auth) {
        throw new Error('Authentication service not available');
      }
      const result = await auth.signInWithEmailAndPassword(email, password);
      return { success: true, user: result.user };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  };

  // Register with email and password
  const register = async (email, password, displayName) => {
    try {
      if (!auth) {
        throw new Error('Authentication service not available');
      }
      const result = await auth.createUserWithEmailAndPassword(email, password);
      
      // Create user document in Firestore
      const userData = {
        email,
        displayName: displayName || email.split('@')[0],
        role: 'student',
        clubIds: [],
        createdAt: new Date(),
        lastLoginAt: new Date()
      };
      
      await db.collection(COLLECTIONS.USERS).doc(result.user.uid).set(userData);
      
      return { success: true, user: result.user };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    }
  };

  // Logout
  const logout = async () => {
    try {
      if (!auth) {
        // If auth is not available, just clear local state
        setUser(null);
        setUserRole(null);
        setIsAuthenticated(false);
        return { success: true };
      }
      await auth.signOut();
      setUser(null);
      setUserRole(null);
      setIsAuthenticated(false);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  // Refresh user data
  const refreshUserData = async () => {
    if (auth.currentUser) {
      await fetchUserData(auth.currentUser);
    }
  };

  // Check if user is club lead
  const isClubLead = () => {
    return userRole === 'club_lead' || userRole === 'admin';
  };

  // Check if user is admin
  const isAdmin = () => {
    return userRole === 'admin';
  };

  // Additional helper functions
  const isClubAdmin = () => {
    return userRole === 'club_lead' || userRole === 'club_admin' || userRole === 'admin';
  };

  const isStudent = () => {
    return userRole === 'student';
  };

  // Update user profile function
  const updateUserProfile = async (updates) => {
    try {
      if (user) {
        await db.collection(COLLECTIONS.USERS).doc(user.uid).update({
          ...updates,
          updatedAt: new Date()
        });
        setUser(prev => ({ ...prev, ...updates }));
      }
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  };

  const value = {
    user,
    userRole,
    userProfile: user, // For compatibility
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    refreshUserData,
    updateUserProfile,
    isClubLead,
    isClubAdmin,
    isStudent,
    isAdmin
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};