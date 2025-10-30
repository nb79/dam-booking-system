# 🔐 Dam Booking System - User Credentials

## 👨‍💼 **Admin User Credentials**

```
Email:    admin@dambook.com
Password: AdminPass123
Role:     admin
Name:     Admin User
Phone:    1-555-0101
```

### Admin Capabilities:
- ✅ All user functions (booking dams, managing profile)
- ✅ User management (view, create, edit, delete users)
- ✅ System administration and configuration
- ✅ Access to admin dashboard and analytics
- ✅ Manage all bookings across the system

---

## 👤 **Regular User Credentials**

```
Email:    user@dambook.com
Password: UserPass123
Role:     user
Name:     John Doe
Phone:    1-555-0202
```

### User Capabilities:
- ✅ Register and login to the system
- ✅ Browse available dams for booking
- ✅ Create and manage their own bookings
- ✅ Update personal profile information
- ✅ View booking history

---

## 🚀 **How to Use These Credentials**

### **1. Frontend Access (React App)**
1. Start the frontend server:
   ```bash
   cd frontend && npm start
   ```
2. Open browser to: `http://localhost:3000`
3. Click "Sign in" and use either set of credentials above

### **2. Direct API Testing**
You can test the API directly using curl:

#### Login as Admin:
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@dambook.com", "password": "AdminPass123"}'
```

#### Login as Regular User:
```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@dambook.com", "password": "UserPass123"}'
```

### **3. Database IDs**
- **Admin User ID:** `6902af72c2fb9f6e62164c60`
- **Regular User ID:** `6902af72c2fb9f6e62164c63`

---

## 🔒 **Security Notes**

⚠️ **Important Security Information:**
- These are **development/demo credentials** only
- **DO NOT use these credentials in production**
- Change passwords before deploying to production
- Admin credentials provide full system access

### **Production Security Checklist:**
- [ ] Change default passwords to strong, unique passwords
- [ ] Update email addresses to real administrative emails
- [ ] Enable two-factor authentication (if implemented)
- [ ] Review and limit admin user access
- [ ] Set up proper user provisioning process
- [ ] Implement password complexity requirements
- [ ] Enable account lockout policies

---

## 📊 **Current User Statistics**

```
Total Users:   2
Admin Users:   1
Regular Users: 1
Active Users:  2
```

---

## 🔧 **Management Commands**

### **Reset User Passwords (Development Only):**
```bash
# Run the user creation script again to recreate users
cd backend && node createUsers.js
```

### **Check User Status via API:**
```bash
# Get current user info (requires valid JWT token)
curl -H "Authorization: Bearer <JWT_TOKEN>" http://localhost:5001/api/auth/me
```

### **Admin: Get All Users:**
```bash
# Get all users (admin only - requires admin JWT token)
curl -H "Authorization: Bearer <ADMIN_JWT_TOKEN>" http://localhost:5001/api/users
```

---

## 📱 **Testing Both User Types**

1. **Test Admin Flow:**
   - Login with admin@dambook.com
   - Verify "Admin" badge appears in dashboard
   - Check access to admin features

2. **Test Regular User Flow:**
   - Login with user@dambook.com
   - Verify standard user interface
   - Confirm no admin features are visible

3. **Test Role-Based Access:**
   - Try accessing admin endpoints with regular user token
   - Verify proper 403 Forbidden responses

---

*Generated on: October 30, 2025*  
*Database: MongoDB Atlas - dam_booking*  
*Environment: Development*