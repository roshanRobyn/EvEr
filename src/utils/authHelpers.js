/**
 * Authentication helper utilities
 */

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Check if email is from allowed domains (optional)
export const isAllowedEmailDomain = (email) => {
  // Add your university/organization domains here
  const allowedDomains = [
    'gmail.com',
    'university.edu',
    'student.university.edu',
    // Add more domains as needed
  ];
  
  const domain = email.split('@')[1]?.toLowerCase();
  return allowedDomains.includes(domain);
};

// Generate user display name from email
export const generateDisplayName = (email) => {
  if (!email) return 'User';
  
  const username = email.split('@')[0];
  // Capitalize first letter and replace dots/underscores with spaces
  return username
    .replace(/[._]/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// Format authentication errors for user display
export const formatAuthError = (error) => {
  const errorCode = error.code || error.message;
  
  switch (errorCode) {
    case 'auth/user-not-found':
      return 'No account found with this email address.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact support.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection and try again.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in was cancelled.';
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled.';
    default:
      return error.message || 'An error occurred during authentication.';
  }
};

// Check if user has required permissions
export const hasPermission = (userRole, requiredRole) => {
  const roleHierarchy = {
    'student': 0,
    'club_admin': 1,
    'club_lead': 2,
    'admin': 3
  };
  
  const userLevel = roleHierarchy[userRole] || 0;
  const requiredLevel = roleHierarchy[requiredRole] || 0;
  
  return userLevel >= requiredLevel;
};

// Generate QR code data for events
export const generateQRCodeData = (eventId, userId) => {
  return JSON.stringify({
    eventId,
    userId,
    timestamp: Date.now(),
    version: '1.0'
  });
};

// Parse QR code data
export const parseQRCodeData = (qrData) => {
  try {
    const data = JSON.parse(qrData);
    return {
      isValid: !!(data.eventId && data.userId && data.timestamp),
      ...data
    };
  } catch (error) {
    return { isValid: false };
  }
};

// Check if user can access feature based on role
export const canAccessFeature = (userRole, feature) => {
  const featurePermissions = {
    'create_events': ['club_lead', 'admin'],
    'approve_events': ['admin'],
    'manage_registrations': ['club_lead', 'admin'],
    'scan_qr_codes': ['club_lead', 'club_admin', 'admin'],
    'export_data': ['club_lead', 'admin'],
    'manage_users': ['admin'],
    'generate_tokens': ['admin']
  };
  
  const allowedRoles = featurePermissions[feature] || [];
  return allowedRoles.includes(userRole);
};

// Sanitize user input
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return '';
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .substring(0, 500); // Limit length
};

// Generate secure random string
export const generateSecureId = (length = 16) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  return result;
};

// Format date for display
export const formatEventDate = (dateString) => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch (error) {
    return dateString;
  }
};

// Format time for display
export const formatEventTime = (timeString) => {
  try {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  } catch (error) {
    return timeString;
  }
};

// Check if event is upcoming
export const isUpcomingEvent = (eventDate) => {
  try {
    const event = new Date(eventDate);
    const now = new Date();
    return event > now;
  } catch (error) {
    return false;
  }
};

// Get event status color
export const getEventStatusColor = (status) => {
  const colors = {
    'pending_approval': '#FFA500',
    'published': '#4CAF50',
    'cancelled': '#F44336',
    'draft': '#9E9E9E'
  };
  
  return colors[status] || '#9E9E9E';
};