# 👥 User Roles & Admin System Guide

## 🔐 How Firebase Auth + Firestore Users Work

### **The Connection:**
```
Firebase Auth (Login) → User gets UID → Firestore users/{UID} → Contains role
```

### **Example Flow:**
1. User registers with email: `admin@example.com`
2. Firebase Auth creates user with UID: `abc123xyz`
3. App creates Firestore document: `users/abc123xyz`
4. Document contains: `{ email: "admin@example.com", role: "student" }`

## 👑 **User Roles System**

### **Available Roles:**
- **`student`** - Default role, can browse and register for events
- **`club_lead`** - Can create events, manage registrations
- **`club_admin`** - Can manage club events and members  
- **`admin`** - Full system access, can manage all users and clubs

### **Role Hierarchy:**
```
admin > club_lead > club_admin > student
```

## 🚀 **How to Create Admin Users**

### **Method 1: Manual (Firebase Console)**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project → **Firestore Database**
3. Go to `users` collection
4. Find the user document (by UID)
5. Edit the `role` field to `"admin"`

### **Method 2: Via App Registration**
1. Register normally in the app (creates `student` role)
2. Manually change role in Firestore Console
3. User will have admin access on next login

### **Method 3: Database Setup Script**
Run the setup script I created:
```bash
node setup-firestore-data.js
```
This creates sample users including admins.

## 🔧 **Step-by-Step: Make Someone Admin**

### **Example: Make `test@example.com` an admin**

1. **User registers** in app with `test@example.com`
2. **Firebase Auth** creates user with UID (e.g., `xyz789`)
3. **App creates** Firestore doc: `users/xyz789` with `role: "student"`
4. **You manually edit** in Firebase Console:
   ```json
   {
     "email": "test@example.com",
     "displayName": "Test User",
     "role": "admin",  // ← Change this from "student" to "admin"
     "clubIds": [],
     "createdAt": "2024-01-01T00:00:00Z"
   }
   ```
5. **User logs out and back in** → Now has admin access

## 🏛️ **Club Lead System**

### **How Club Leads Work:**
1. **Admin creates club** in Firestore `clubs` collection
2. **Admin sets `leadIds`** array with user UIDs
3. **Users with UIDs in `leadIds`** get club management access
4. **Club leads can:**
   - Create events for their club
   - Manage registrations
   - View attendance

### **Example Club Document:**
```json
{
  "name": "Tech Club",
  "leadIds": ["user_uid_1", "user_uid_2"],
  "memberCount": 25,
  "isActive": true
}
```

## 🧪 **Testing the System**

### **Test User Creation:**
1. **Register** with `student@test.com` → Gets `student` role
2. **Register** with `admin@test.com` → Gets `student` role initially
3. **Change role** in Firestore Console to `admin`
4. **Login again** → Should have admin access

### **Verify Roles Work:**
- **Student**: Can only see events, register
- **Admin**: Can see "Host" tab, manage everything
- **Club Lead**: Can create events for their club

## 🔍 **Troubleshooting**

### **"Admin login doesn't work"**
- Check if user exists in `users` collection
- Verify `role` field is exactly `"admin"`
- Make sure user logs out and back in after role change

### **"Permission denied" errors**
- Check Firestore security rules allow the operation
- Verify user is authenticated
- Check if user document exists with correct role

### **"Can't see admin features"**
- Check `userRole` state in app
- Verify `isAdmin()` function returns true
- Check if user document has correct role

## 📋 **Quick Admin Setup Checklist**

- [ ] User registered in app
- [ ] User document exists in `users` collection  
- [ ] Role field set to `"admin"`
- [ ] User logged out and back in
- [ ] Admin features visible in app

The key is: **Firebase Auth handles login, Firestore handles roles and permissions!**