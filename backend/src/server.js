const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const { connectDB, getDBHealth } = require('./config/database');
const { securityConfig } = require('./config/security');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const boatRoutes = require('./routes/boats');

const app = express();

// Enhanced security middleware
app.use(helmet(securityConfig.getHelmetConfig()));

// Trust proxy in production (for proper IP detection behind load balancers)
if (process.env.NODE_ENV === 'production' && process.env.TRUST_PROXY) {
  app.set('trust proxy', 1);
}

// Rate limiting with environment configuration
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes default
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // requests per window
  message: {
    error: 'Too many requests from this IP',
    message: 'Please try again later.',
    retryAfter: Math.ceil((parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000) / 1000)
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
app.use(limiter);

// CORS configuration with multiple origins
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',').map(origin => origin.trim())
  : [process.env.CLIENT_URL || 'http://localhost:3000'];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    } else {
      return callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/api/uploads', express.static(path.join(__dirname, '../uploads')));

// Initialize secure MongoDB connection
async function initializeDatabase() {
  try {
    await connectDB();
  } catch (error) {
    console.error('🚨 Failed to initialize database:', error);
    process.exit(1);
  }
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/boats', boatRoutes);

// Health check endpoint with database and security status
app.get('/api/health', (req, res) => {
  const dbHealth = getDBHealth();
  const securityStatus = securityConfig.getSecurityStatus();
  
  res.json({ 
    status: 'OK', 
    message: 'Dam Booking API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    database: {
      status: dbHealth.isConnected ? 'connected' : 'disconnected',
      name: dbHealth.database,
      collections: dbHealth.collections,
      readyState: dbHealth.readyState
    },
    security: securityStatus,
    version: require('../package.json').version || '1.0.0'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

// Start server with database initialization
async function startServer() {
  try {
    // Initialize database connection first
    await initializeDatabase();
    
    // Start HTTP server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
      console.log(`📡 CORS origins: ${allowedOrigins.join(', ')}`);
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`🔧 Frontend URL: ${process.env.CLIENT_URL}`);
      }
    });
    
  } catch (error) {
    console.error('🚨 Failed to start server:', error);
    process.exit(1);
  }
}

// Start the application
startServer();