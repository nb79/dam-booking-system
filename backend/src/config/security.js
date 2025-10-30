/**
 * Security Configuration Utility
 * Provides additional security configurations and validations
 */

const crypto = require('crypto');

class SecurityConfig {
  constructor() {
    this.validateEnvironment();
  }

  /**
   * Validate critical environment variables
   */
  validateEnvironment() {
    const requiredVars = {
      JWT_SECRET: 'JWT secret key is required',
      MONGODB_USERNAME: 'MongoDB username is required (or use MONGODB_URI)',
      MONGODB_PASSWORD: 'MongoDB password is required (or use MONGODB_URI)',
    };

    const errors = [];

    // Check required variables
    Object.entries(requiredVars).forEach(([varName, message]) => {
      if (!process.env[varName] && !process.env.MONGODB_URI) {
        if (varName !== 'MONGODB_USERNAME' && varName !== 'MONGODB_PASSWORD') {
          errors.push(`${varName}: ${message}`);
        }
      }
    });

    // Validate JWT secret strength
    if (process.env.JWT_SECRET) {
      if (process.env.JWT_SECRET.length < 32) {
        errors.push('JWT_SECRET: Must be at least 32 characters for security');
      }
      
      if (process.env.JWT_SECRET.includes('your_super_secret') || 
          process.env.JWT_SECRET.includes('change_in_production')) {
        errors.push('JWT_SECRET: Default secret detected. Change to a secure random key');
      }
    }

    // Validate production settings
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.CLIENT_URL || process.env.CLIENT_URL.includes('localhost')) {
        errors.push('CLIENT_URL: Production environment should not use localhost');
      }

      if (process.env.MONGODB_PASSWORD === 'oQXBsqHSRhF3s8X3') {
        errors.push('MONGODB_PASSWORD: Default password detected. Use production credentials');
      }
    }

    if (errors.length > 0) {
      console.error('🚨 Security Configuration Errors:');
      errors.forEach(error => console.error(`   - ${error}`));
      
      if (process.env.NODE_ENV === 'production') {
        console.error('🛑 Stopping server due to security issues in production');
        process.exit(1);
      } else {
        console.warn('⚠️  Please fix these security issues before deploying to production');
      }
    }
  }

  /**
   * Generate a secure JWT secret
   * @returns {string} Cryptographically secure random string
   */
  static generateJWTSecret() {
    return crypto.randomBytes(64).toString('hex');
  }

  /**
   * Generate a secure database password
   * @returns {string} Secure random password
   */
  static generateSecurePassword(length = 32) {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    
    return password;
  }

  /**
   * Get security headers configuration for Helmet
   * @returns {object} Helmet configuration object
   */
  getHelmetConfig() {
    return {
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"],
          connectSrc: ["'self'"],
          fontSrc: ["'self'"],
          objectSrc: ["'none'"],
          mediaSrc: ["'self'"],
          frameSrc: ["'none'"],
        },
      },
      crossOriginEmbedderPolicy: false, // Disable for API usage
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
      },
      noSniff: true,
      frameguard: { action: 'deny' },
      xssFilter: true,
    };
  }

  /**
   * Mask sensitive information for logging
   * @param {string} value - Sensitive value to mask
   * @returns {string} Masked value
   */
  static maskSensitive(value) {
    if (!value || value.length < 6) return '***';
    return value.slice(0, 3) + '*'.repeat(value.length - 6) + value.slice(-3);
  }

  /**
   * Get security report for health checks
   * @returns {object} Security status information
   */
  getSecurityStatus() {
    return {
      jwtSecretLength: process.env.JWT_SECRET ? process.env.JWT_SECRET.length : 0,
      jwtSecretSecure: process.env.JWT_SECRET && 
                      process.env.JWT_SECRET.length >= 32 && 
                      !process.env.JWT_SECRET.includes('your_super_secret'),
      corsConfigured: !!process.env.ALLOWED_ORIGINS || !!process.env.CLIENT_URL,
      productionReady: process.env.NODE_ENV === 'production' ? 
        this.isProductionReady() : 'N/A (development)',
      rateLimitingEnabled: true,
      httpsRequired: process.env.NODE_ENV === 'production',
    };
  }

  /**
   * Check if configuration is production ready
   * @returns {boolean} Production readiness status
   */
  isProductionReady() {
    const checks = [
      process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 32,
      process.env.CLIENT_URL && !process.env.CLIENT_URL.includes('localhost'),
      process.env.MONGODB_PASSWORD !== 'oQXBsqHSRhF3s8X3',
      !process.env.JWT_SECRET?.includes('your_super_secret'),
    ];
    
    return checks.every(check => check === true);
  }
}

module.exports = {
  SecurityConfig,
  securityConfig: new SecurityConfig(),
};