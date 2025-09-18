# 🚀 Firebase Integration Guide

## 🎯 **Firebase Setup Complete**

The app is now configured to use real Firebase integration with:

### **✅ What's Configured:**

- Firebase Authentication with email/password
- Firestore database for events and registrations
- Real-time data synchronization
- User profile management
- Event registration system

### **🚀 Getting Started**

```bash
cd evei-mobile-fresh
npm install
npm start
```

---

## 🔧 **Firebase Configuration**

The app uses environment variables for Firebase config. Your `.env` file contains:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
# ... other Firebase config
```

### **Troubleshooting Firebase Issues:**

### **Option A: Clear Cache**

```bash
npm run clear-cache
```

### **Option B: Reinstall Dependencies**

```bash
rm -rf node_modules
npm install
```

### **Option C: Check Firebase Console**

- Ensure Authentication is enabled
- Verify Firestore database exists
- Check security rules are configured

---

## 🤖 **Firebase Collections for Discord Bot**

The app uses these Firestore collections:

### **Key Collections:**

1. **`events`** - Main collection for Discord bot integration
2. **`users`** - User profiles with Discord IDs
3. **`registrations`** - Event registrations
4. **`clubs`** - Club information
5. **`onboarding_tokens`** - Club lead tokens

### **Discord Bot Integration Points:**

- Parse Discord messages → Create `events` documents
- Link Discord users via `discordId` field in user profiles
- Handle event approval workflow
- Provide registration updates

---

## 🎉 **Next Steps**

1. **Set up Firebase Security Rules** (see Firebase console)
2. **Test authentication flow**
3. **Add initial data** to Firestore collections
4. **Build Discord bot integration**

---

## 🔄 **Development Commands**

- **Start app**: `npm start`
- **Clear cache**: `npm run clear-cache`
- **Reset**: `npm run reset`

The app now uses real Firebase integration!
