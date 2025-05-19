require('dotenv').config();

const config = {
  development: {
    port: process.env.PORT || 3000,
    baseUrl: `http://localhost:${process.env.PORT || 3000}`,
    database: {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'project_tma_dev'
    },
    cors: {
      origin: 'http://localhost:3000', // Frontend URL in development
      credentials: true
    }
  },
  
  production: {
    port: process.env.PORT || 3000,
    baseUrl: process.env.DOMAIN_URL, // This will be your production domain
    database: {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'project_tma_prod'
    },
    cors: {
      origin: process.env.FRONTEND_URL, // Frontend URL in production
      credentials: true
    }
  }
};

// Get current environment from NODE_ENV, default to development
const env = process.env.NODE_ENV || 'development';

// Export the configuration for the current environment
module.exports = config[env]; 