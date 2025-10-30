const mongoose = require('mongoose');

/**
 * Database Configuration and Connection Manager
 * Handles secure MongoDB Atlas connection with split environment variables
 */
class DatabaseConfig {
  constructor() {
    this.isConnected = false;
    this.connectionString = this.buildConnectionString();
    this.connectionOptions = this.getConnectionOptions();
  }

  /**
   * Build MongoDB connection string from environment variables
   * @returns {string} Complete MongoDB connection URI
   */
  buildConnectionString() {
    const {
      MONGODB_PROTOCOL,
      MONGODB_USERNAME,
      MONGODB_PASSWORD,
      MONGODB_CLUSTER,
      MONGODB_DATABASE,
      MONGODB_URI
    } = process.env;

    // Use full URI if provided, otherwise build from components
    if (MONGODB_URI) {
      console.log('🔗 Using full MongoDB URI from environment');
      return MONGODB_URI;
    }

    // Validate required environment variables
    const requiredVars = [
      'MONGODB_PROTOCOL',
      'MONGODB_USERNAME', 
      'MONGODB_PASSWORD',
      'MONGODB_CLUSTER',
      'MONGODB_DATABASE'
    ];

    const missing = requiredVars.filter(varName => !process.env[varName]);
    if (missing.length > 0) {
      throw new Error(`Missing required MongoDB environment variables: ${missing.join(', ')}`);
    }

    // Build connection string from components
    const connectionString = `${MONGODB_PROTOCOL}://${MONGODB_USERNAME}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}/${MONGODB_DATABASE}`;
    
    console.log('🔗 Built MongoDB connection string from split variables');
    return connectionString;
  }

  /**
   * Get MongoDB connection options from environment variables
   * @returns {object} Mongoose connection options
   */
  getConnectionOptions() {
    const options = {
      // Connection pool settings
      maxPoolSize: parseInt(process.env.MONGODB_MAX_POOL_SIZE) || 10,
      minPoolSize: parseInt(process.env.MONGODB_MIN_POOL_SIZE) || 5,
      maxIdleTimeMS: parseInt(process.env.MONGODB_MAX_IDLE_TIME) || 30000,
      
      // Connection timeout settings
      serverSelectionTimeoutMS: parseInt(process.env.MONGODB_SERVER_SELECTION_TIMEOUT) || 5000,
      socketTimeoutMS: parseInt(process.env.MONGODB_SOCKET_TIMEOUT) || 45000,
      heartbeatFrequencyMS: parseInt(process.env.MONGODB_HEARTBEAT_FREQUENCY) || 10000,
      
      // Write and read settings
      retryWrites: process.env.MONGODB_RETRY_WRITES === 'true',
      writeConcern: {
        w: process.env.MONGODB_WRITE_CONCERN || 'majority',
        wtimeout: 5000
      },
      readPreference: process.env.MONGODB_READ_PREFERENCE || 'primary',
      
      // Application name for MongoDB Atlas monitoring
      appName: process.env.MONGODB_APP_NAME || process.env.APP_NAME || 'dam-booking-system',
      
      // Additional security and performance options
      bufferCommands: false, // Disable mongoose buffering
    };

    // Add query parameters for Atlas connection
    const queryParams = new URLSearchParams();
    
    if (process.env.MONGODB_RETRY_WRITES) {
      queryParams.set('retryWrites', process.env.MONGODB_RETRY_WRITES);
    }
    
    if (process.env.MONGODB_WRITE_CONCERN) {
      queryParams.set('w', process.env.MONGODB_WRITE_CONCERN);
    }
    
    if (process.env.MONGODB_APP_NAME) {
      queryParams.set('appName', process.env.MONGODB_APP_NAME);
    }

    // Append query parameters to connection string if built from components
    if (queryParams.toString() && !process.env.MONGODB_URI) {
      this.connectionString += `?${queryParams.toString()}`;
    }

    return options;
  }

  /**
   * Connect to MongoDB Atlas with retry logic
   * @returns {Promise<void>}
   */
  async connect() {
    if (this.isConnected) {
      console.log('📦 Already connected to MongoDB');
      return;
    }

    const maxRetries = 3;
    let retries = 0;

    while (retries < maxRetries) {
      try {
        console.log(`🔄 Attempting to connect to MongoDB (attempt ${retries + 1}/${maxRetries})`);
        
        await mongoose.connect(this.connectionString, this.connectionOptions);
        
        this.isConnected = true;
        
        console.log('✅ Successfully connected to MongoDB Atlas');
        console.log(`📊 Database: ${process.env.MONGODB_DATABASE || 'dam_booking'}`);
        console.log(`🏷️  App Name: ${this.connectionOptions.appName}`);
        console.log(`🔧 Pool Size: ${this.connectionOptions.minPoolSize}-${this.connectionOptions.maxPoolSize}`);
        
        // Set up connection event listeners
        this.setupEventListeners();
        
        return;
        
      } catch (error) {
        retries++;
        console.error(`❌ MongoDB connection attempt ${retries} failed:`, error.message);
        
        if (retries >= maxRetries) {
          console.error('🚨 Max connection retries exceeded. Exiting...');
          process.exit(1);
        }
        
        // Wait before retry (exponential backoff)
        const delay = Math.pow(2, retries) * 1000;
        console.log(`⏳ Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  /**
   * Set up MongoDB connection event listeners
   */
  setupEventListeners() {
    // Connection events
    mongoose.connection.on('connected', () => {
      console.log('🟢 MongoDB connection established');
    });

    mongoose.connection.on('disconnected', () => {
      console.log('🔴 MongoDB connection lost');
      this.isConnected = false;
    });

    mongoose.connection.on('reconnected', () => {
      console.log('🟡 MongoDB reconnected');
      this.isConnected = true;
    });

    mongoose.connection.on('error', (error) => {
      console.error('🚨 MongoDB connection error:', error);
    });

    // Process event listeners
    process.on('SIGINT', async () => {
      await this.disconnect();
      process.exit(0);
    });

    process.on('SIGTERM', async () => {
      await this.disconnect();
      process.exit(0);
    });
  }

  /**
   * Gracefully disconnect from MongoDB
   * @returns {Promise<void>}
   */
  async disconnect() {
    if (!this.isConnected) {
      return;
    }

    try {
      await mongoose.connection.close();
      console.log('👋 Disconnected from MongoDB Atlas');
      this.isConnected = false;
    } catch (error) {
      console.error('❌ Error disconnecting from MongoDB:', error);
    }
  }

  /**
   * Get connection status and health information
   * @returns {object} Connection health information
   */
  getHealthInfo() {
    return {
      isConnected: this.isConnected,
      readyState: mongoose.connection.readyState,
      database: mongoose.connection.db?.databaseName,
      host: mongoose.connection.host,
      port: mongoose.connection.port,
      collections: mongoose.connection.db?.collections ? 
        Object.keys(mongoose.connection.db.collections).length : 0
    };
  }
}

// Create singleton instance
const dbConfig = new DatabaseConfig();

module.exports = {
  DatabaseConfig,
  dbConfig,
  connectDB: () => dbConfig.connect(),
  disconnectDB: () => dbConfig.disconnect(),
  getDBHealth: () => dbConfig.getHealthInfo()
};