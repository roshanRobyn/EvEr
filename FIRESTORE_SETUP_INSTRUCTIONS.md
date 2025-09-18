# 🔥 Firestore Database Setup Instructions

## 📋 What This Script Does

The `setup-firestore-data.js` script will automatically create all required Firestore collections with sample data:

- ✅ **users** - 3 sample users (admin, club lead, student)
- ✅ **clubs** - 2 clubs (Technology Club, Sports Club)  
- ✅ **events** - 3 events (AI Workshop, Sports Tournament, Hackathon)
- ✅ **registrations** - 2 sample registrations
- ✅ **onboarding_tokens** - 2 tokens for club registration
- ✅ **admin_logs** - System logs

## 🚀 Quick Setup (3 Steps)

### Step 1: Get Firebase Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (`evei-605f1`)
3. Go to **Project Settings** → **Service Accounts**
4. Click **"Generate new private key"**
5. Download the JSON file
6. **Rename it to**: `firebase-service-account-key.json`
7. **Place it in**: `EvErApp/` folder (same level as setup script)

### Step 2: Install Dependencies & Run Script

```bash
cd EvErApp

# Install Firebase Admin SDK
npm install firebase-admin

# Run the setup script
node setup-firestore-data.js
```

### Step 3: Verify in Firebase Console

1. Go to Firebase Console → Firestore Database
2. You should see all 6 collections created with sample data
3. Your app is now ready to use!

## 🔒 Security Note

- **Keep `firebase-service-account-key.json` private** - don't commit it to git
- The script uses admin privileges to create data
- Run this script only once for initial setup

## 📱 Test Your App

After running the script:

```bash
# Start your React Native app
npm start
```

You should now be able to:
- ✅ See events in the app
- ✅ Register for events  
- ✅ Login with sample users
- ✅ Browse clubs and events

## 🧪 Sample Login Credentials

The script creates these test users:

| Email | Role | Password |
|-------|------|----------|
| admin@evei.com | admin | (create via app) |
| clublead@evei.com | club_lead | (create via app) |
| student@evei.com | student | (create via app) |

*Note: You'll need to create passwords for these users through your app's registration flow.*

## 🆘 Troubleshooting

### "Service account key not found"
- Make sure `firebase-service-account-key.json` is in the `EvErApp/` folder
- Check the filename is exactly correct

### "Permission denied"
- Verify you downloaded the service account key from the correct Firebase project
- Make sure the key has admin privileges

### "Project not found"
- Check that the `projectId` in the script matches your Firebase project ID
- Verify your Firebase project is active

## 🎉 Success!

Once the script runs successfully, your Firestore database will be fully populated and your mobile app will have real data to work with!