# DAM Booking System v0.1# Dam Booking System



A comprehensive boat booking and management system built with React, TypeScript, Node.js, and MongoDB.A full-stack web application for booking dam usage with boats. Built with React, Node.js, Express, and MongoDB.



## 🚀 Features## Features



### User Management- **Authentication & Authorization**

- **Authentication**: Secure login/register with JWT tokens  - JWT-based authentication

- **Role-based Access**: User and Admin roles  - Role-based access control (User/Admin)

- **Profile Management**: Update user details and passwords  - Secure password hashing with bcrypt

- **User Avatar**: Profile pictures from boat photos  - Protected routes



### Boat Management- **User Management**

- **CRUD Operations**: Create, read, update, delete boats  - User registration and login

- **Photo Upload**: Multiple boat photo uploads with preview  - Profile management

- **Document Management**: Upload and organize boat documents  - Admin user management interface

- **File Organization**: Organized file storage by boat and type

- **Security Features**

### Admin Features  - Rate limiting

- **User Management**: Full CRUD operations for users  - CORS protection

- **Statistics Dashboard**: User and system statistics  - Helmet security headers

- **Role Management**: Assign and modify user roles  - Input validation



### UI/UX## Technology Stack

- **Modern Design**: Clean, responsive interface

- **Modal System**: Interactive photo selection and management### Backend

- **Error Handling**: Comprehensive error handling and user feedback- Node.js & Express.js

- **Loading States**: Smooth loading indicators- MongoDB Atlas

- JWT for authentication

## 🏗️ Architecture- bcryptjs for password hashing

- Express-validator for input validation

### Frontend (`/frontend`)- Mongoose ODM

- **React 18** with TypeScript

- **React Router** for navigation### Frontend

- **Context API** for state management- React 18 with TypeScript

- **Axios** for API communication- React Router for navigation

- **React Hook Form** with Yup validation- React Hook Form for form management

- **React Toastify** for notifications- Tailwind CSS for styling

- Axios for API calls

### Backend (`/backend`)- React Toastify for notifications

- **Node.js** with Express

- **MongoDB** with Mongoose ODM## 🚀 Quick Start

- **JWT** authentication

- **Multer** for file uploads### Using Management Scripts (Recommended)

- **bcryptjs** for password hashing

- **CORS** enabled for cross-origin requests```bash

# Start the entire application

### File Storage./dam-booking.sh start

- **Organized Structure**: `/uploads/boats/photos/` and `/uploads/boats/documents/`

- **Static File Serving**: Express serves uploaded files# Check service status

- **File Validation**: Type and size validation./dam-booking.sh status



## 📋 Prerequisites# Stop all services

./dam-booking.sh stop

- **Node.js** (v16 or higher)

- **MongoDB** (local or MongoDB Atlas)# Interactive development menu

- **npm** or **yarn**./dam-booking.sh dev

```

## 🚀 Quick Start

### Manual Setup

### 1. Clone the repository

```bash1. **Clone and setup backend**:

git clone <repository-url>   ```bash

cd dam_booking   cd backend

```   npm install

   # Create .env file with MongoDB credentials

### 2. Backend Setup   npm run dev

```bash   ```

cd backend

npm install2. **Setup frontend** (in new terminal):

cp .env.example .env   ```bash

# Edit .env with your MongoDB connection string and JWT secret   cd frontend  

npm run dev   npm install

```   npm start

   ```

### 3. Frontend Setup

```bash## 🛠️ Management Scripts

cd frontend

npm installThe project includes comprehensive shell scripts for easy service management:

# Create .env file with REACT_APP_API_URL=http://localhost:5001/api

npm start- **`./dam-booking.sh`** - Main entry point with simple commands

```- **`./scripts/start-all.sh`** - Start all services with port cleanup

- **`./scripts/stop-all.sh`** - Stop all services gracefully

### 4. Access the Application- **`./scripts/restart-all.sh`** - Restart all services

- **Frontend**: http://localhost:3000- **`./scripts/status.sh`** - Check service status and health

- **Backend API**: http://localhost:5001/api- **`./scripts/logs.sh`** - View logs and debugging info

- **Health Check**: http://localhost:5001/api/health- **`./scripts/dev-helper.sh`** - Interactive development menu



## 🔧 Environment Variables### Script Features

- ✅ Automatic port conflict resolution

### Backend (.env)- ✅ Process health monitoring  

```env- ✅ Directory validation

PORT=5001- ✅ Dependency checking

MONGODB_URI=mongodb://localhost:27017/dam_booking- ✅ Graceful shutdown handling

JWT_SECRET=your-super-secret-jwt-key- ✅ Real-time status updates

JWT_EXPIRE=30d

NODE_ENV=development## Project Structure

```

```

### Frontend (.env)dam_booking/

```env├── backend/

REACT_APP_API_URL=http://localhost:5001/api│   ├── src/

```│   │   ├── controllers/

│   │   ├── middleware/

## 📁 Project Structure│   │   ├── models/

│   │   ├── routes/

```├── scripts/                   # Management Scripts

dam_booking/│   ├── start-all.sh          # Start all services

├── backend/│   ├── stop-all.sh           # Stop all services  

│   ├── src/│   ├── restart-all.sh        # Restart services

│   │   ├── controllers/     # Route handlers│   ├── status.sh             # Check status

│   │   ├── middleware/      # Custom middleware│   ├── logs.sh               # View logs

│   │   ├── models/          # MongoDB models│   ├── dev-helper.sh         # Interactive menu

│   │   ├── routes/          # API routes│   └── README.md             # Scripts documentation

│   │   └── server.js        # Entry point├── dam-booking.sh            # Main entry point

│   ├── uploads/             # File storage│   │   └── server.js

│   └── package.json│   ├── package.json

├── frontend/│   └── .env

│   ├── src/└── frontend/

│   │   ├── components/      # React components    ├── src/

│   │   ├── contexts/        # React contexts    │   ├── components/

│   │   ├── pages/           # Page components    │   ├── contexts/

│   │   ├── services/        # API services    │   ├── pages/

│   │   ├── types/           # TypeScript types    │   ├── services/

│   │   └── index.tsx        # Entry point    │   └── types/

│   └── package.json    ├── package.json

├── scripts/                 # Utility scripts    └── .env

└── README.md```

```

## Setup Instructions

## 🔌 API Endpoints

### Prerequisites

### Authentication- Node.js (v16 or higher)

- `POST /auth/register` - Register new user- npm or yarn

- `POST /auth/login` - Login user- MongoDB Atlas account

- `GET /auth/me` - Get current user

- `PUT /auth/updatedetails` - Update user details### Backend Setup

- `PUT /auth/updatepassword` - Update password

- `POST /auth/logout` - Logout user1. Navigate to the backend directory:

   ```bash

### User Management (Admin)   cd backend

- `GET /users` - Get all users   ```

- `GET /users/:id` - Get user by ID

- `POST /users` - Create user2. Install dependencies:

- `PUT /users/:id` - Update user   ```bash

- `DELETE /users/:id` - Delete user   npm install

- `GET /users/stats` - Get user statistics   ```



### Boat Management3. Update the `.env` file with your configuration:

- `GET /boats` - Get user's boats   ```env

- `GET /boats/:id` - Get boat by ID   NODE_ENV=development

- `POST /boats` - Create boat   PORT=5000

- `PUT /boats/:id` - Update boat   JWT_SECRET=your_super_secret_jwt_key_here

- `DELETE /boats/:id` - Delete boat   JWT_EXPIRE=7d

- `POST /boats/:id/photos` - Upload photos   MONGODB_URI=mongodb+srv://book_db_user:oQXBsqHSRhF3s8X3@cluster0-booking.rfwmrql.mongodb.net/dam_booking?retryWrites=true&w=majority&appName=Cluster0-booking

- `POST /boats/:id/documents` - Upload documents   CLIENT_URL=http://localhost:3000

- `DELETE /boats/:id/photos/:photoId` - Delete photo   ```

- `DELETE /boats/:id/documents/:docId` - Delete document

4. Start the development server:

### System   ```bash

- `GET /health` - Health check with system info   npm run dev

   ```

## 🧪 Testing

The backend server will start on `http://localhost:5000`

```bash

# Backend tests### Frontend Setup

cd backend

npm test1. Navigate to the frontend directory:

   ```bash

# Frontend tests   cd frontend

cd frontend   ```

npm test

```2. Install dependencies:

   ```bash

## 🚀 Deployment   npm install

   ```

### Production Build

```bash3. Update the `.env` file:

# Frontend production build   ```env

cd frontend   REACT_APP_API_URL=http://localhost:5000/api

npm run build   ```



# Backend production mode4. Start the development server:

cd backend   ```bash

npm start   npm start

```   ```



### Environment SetupThe frontend will start on `http://localhost:3000`

- Set `NODE_ENV=production`

- Use production MongoDB instance## API Endpoints

- Set secure JWT secrets

- Configure proper CORS origins### Authentication Routes (`/api/auth`)

- `POST /register` - Register a new user

## 🔐 Security Features- `POST /login` - User login

- `GET /me` - Get current user info

- **JWT Authentication**: Secure token-based auth- `PUT /updatedetails` - Update user details

- **Password Hashing**: bcrypt with salt rounds- `PUT /updatepassword` - Update password

- **Input Validation**: Server-side validation- `POST /logout` - User logout

- **File Upload Security**: Type and size restrictions

- **CORS Configuration**: Controlled cross-origin access### User Management Routes (`/api/users`) - Admin Only

- **Error Handling**: Secure error responses- `GET /` - Get all users (with pagination/filtering)

- `GET /stats` - Get user statistics

## 📚 Additional Documentation- `GET /:id` - Get specific user

- `POST /` - Create new user

- [Quick Start Guide](QUICK-START.md)- `PUT /:id` - Update user

- [Security Documentation](SECURITY.md)- `DELETE /:id` - Delete user

- [User Management Guide](USER_MANAGEMENT_GUIDE.md)

- [Credentials Reference](CREDENTIALS.md)## User Roles



## 📝 License### User

- Can register and login

This project is licensed under the MIT License.- Can view and book available dams

- Can manage their own bookings

## 🤝 Contributing- Can update their profile



1. Fork the repository### Admin

2. Create your feature branch (`git checkout -b feature/AmazingFeature`)- All user capabilities

3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)- Can manage all users

4. Push to the branch (`git push origin feature/AmazingFeature`)- Can manage system configuration

5. Open a Pull Request- Can view all bookings

- Can manage dam availability

## 📞 Support

## Default Admin Account

For support and questions, please open an issue in the GitHub repository.

To create an admin account, you can either:

---

1. Register normally and manually change the role in MongoDB

**Version**: 0.1  2. Use the API to create an admin user:

**Last Updated**: October 30, 2025  

**Status**: Development Release```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Admin",
    "lastName": "User",
    "email": "admin@dambook.com",
    "password": "AdminPass123",
    "role": "admin"
  }'
```

## Development

### Using Management Scripts (Recommended)
```bash
# Start everything with automatic setup
./dam-booking.sh start

# Monitor services
./dam-booking.sh status

# Interactive development helper
./dam-booking.sh dev

# Stop everything cleanly
./dam-booking.sh stop
```

### Manual Development (Alternative)
```bash
# Backend Development
cd backend
npm run dev  # Uses nodemon for auto-restart

# Frontend Development (in separate terminal)
cd frontend
npm start    # React development server with hot reload
```

## 🐛 Troubleshooting

### Port Conflicts
```bash
# Check what's using ports 3000/5001
./dam-booking.sh status

# Clean up and restart
./dam-booking.sh stop
./dam-booking.sh start

# Manual port cleanup if needed
lsof -ti :3000,5001 | xargs kill -9
```

### Service Issues
```bash
# Check service health
./dam-booking.sh status

# View detailed logs
./dam-booking.sh logs

# Restart with fresh dependencies
./dam-booking.sh dev  # Choose option 6: Clean dependencies
```

### Common Problems
1. **"Port already in use"** → Use `./dam-booking.sh stop` first
2. **"Can't connect to MongoDB"** → Check `.env` file in backend/
3. **"npm start fails"** → Ensure you're in correct directory with `package.json`
4. **"Services won't start"** → Run `./scripts/status.sh` to diagnose

## Testing the Application

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Register a new account or login with existing credentials
4. Test the authentication flow and role-based access

## Next Steps

This authentication foundation is ready for extending with:

- Dam/Location management
- Booking system
- Calendar integration
- Payment processing
- Email notifications
- File upload for boat documentation
- Real-time availability updates

## Security Considerations

- JWT tokens are stored in localStorage (consider httpOnly cookies for production)
- Password requirements are enforced
- Rate limiting is implemented
- All inputs are validated
- MongoDB injection protection via Mongoose
- CORS is properly configured

## Production Deployment

For production deployment:

1. Update JWT_SECRET to a strong, random key
2. Set NODE_ENV=production
3. Configure proper CORS origins
4. Set up HTTPS
5. Consider implementing refresh tokens
6. Set up monitoring and logging
7. Configure database backups