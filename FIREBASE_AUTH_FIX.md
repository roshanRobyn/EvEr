# Firebase Auth Error Fix Guide

## 🚨 Current Error
```
[runtime not ready]: Error: Component auth has not been registered yet, js engine: hermes
```

## 🔧 Quick Fixes to Try

### Option 1: Use Simplified Firebase Config (RECOMMENDED)
I've created a simplified Firebase configuration. Your app now uses `firebase-simple.js` which should resolve the auth initialization issues.

**What was changed:**
- Removed React Native specific auth persistence
- Simplified initialization logic
- Removed complex error handling that might cause conflicts

### Option 2: Clear Cache and Restart
```bash
cd evei-mobile-fresh
npm run clear-cache
# OR
expo start --clear
```

### Option 3: Full Reset
```bash
cd evei-mobile-fresh
rm -rf node_modules
npm install
expo start --clear
```

### Option 4: Downgrade Firebase (if still having issues)
```bash
npm install firebase@9.23.0
```

### Option 5: Use Web Firebase Auth (Expo Compatible)
If you're still having issues, we can switch to web-based Firebase auth which is more compatible with Expo:

```javascript
// In firebase-simple.js, we're already using getAuth() which is web-compatible
import { getAuth } from 'firebase/auth';
const auth = getAuth(app);
```

## 🧪 Test the Fix

1. **Stop your current Expo server** (Ctrl+C)
2. **Clear cache**: `expo start --clear`
3. **Check if error is gone**

## 🔍 If Still Having Issues

Try this minimal test:

1. Create a test file `test-firebase.js`:
```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAidWV42yXI0HZV0cTsihrHh8UIZ_2Fkng",
  authDomain: "evei-605f1.firebaseapp.com",
  projectId: "evei-605f1",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

console.log('Firebase initialized successfully:', !!auth);
```

2. Import this in your App.js temporarily to test if basic Firebase works.

## 📱 Alternative: Mock Auth for Development

If Firebase auth continues to be problematic, I can set up a mock auth system for development:

```javascript
// Mock auth context for development
const mockAuth = {
  user: { uid: 'test-user', email: 'test@example.com', displayName: 'Test User' },
  isAuthenticated: true,
  loading: false,
  login: async () => ({ success: true }),
  logout: async () => ({ success: true }),
  // ... other auth methods
};
```

## 🎯 Expected Result

After applying the fix, you should see:
- ✅ No more "Component auth has not been registered" error
- ✅ App loads successfully
- ✅ Firebase auth works normally
- ✅ You can navigate through the app

Let me know which option works for you!